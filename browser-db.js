let db;
const storageKey = "KeyVaultRecords";

async function startDatabase() {
    db = await createKeyVault();

    const saved = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
    );

    for (const [key, value] of saved) {
        db.setRecord(key, value);
    }
}

function saveDatabase() {
    const lines = db.listRecords().split("\n");
    const records = [];

    for (let i = 0; i + 1 < lines.length; i += 2) {
        records.push([lines[i], lines[i + 1]]);
    }

    localStorage.setItem(
        storageKey, JSON.stringify(records)
    );
}

const databaseReady = startDatabase();

window.fetch = async function(path, options = {}) {
    await databaseReady;

    const url = new URL(path, location.href);
    const params = options.body ||
                   url.searchParams;

    const key = params.get("key") || "";
    const value = params.get("value") || "";

    let result = "";
    let status = 200;

    switch (url.pathname) {
        case "/set":
            result = db.setRecord(key, value);
            saveDatabase();
            break;

        case "/get":
            result = db.getRecord(key);
            if (result === "Key not found!")
                status = 404;
            break;

        case "/delete":
            result = db.deleteRecord(key);
            saveDatabase();
            break;

        case "/list":
            result = db.listRecords();
            break;

        case "/count":
            result = String(db.countRecords());
            break;

        default:
            status = 404;
    }

    return new Response(result, {status});
};
