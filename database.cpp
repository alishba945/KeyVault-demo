#include <string>
#include <map>
#include <emscripten/bind.h>
using namespace std;

map<string, string> records;

string setRecord(string key, string value) {
    if (key.empty() || value.empty())
        return "Enter key and value!";

    if (!records.count(key) && records.size() >= 100)
        return "Database is full!";

    records[key] = value;
    return "Record saved successfully!";
}

string getRecord(string key) {
    if (records.count(key))
        return records[key];

    return "Key not found!";
}

string deleteRecord(string key) {
    if (records.erase(key))
        return "Record deleted successfully!";

    return "Key not found!";
}

string listRecords() {
    string result;

    for (auto &record : records) {
        result += record.first + "\n";
        result += record.second + "\n";
    }

    return result;
}

int countRecords() {
    return records.size();
}

EMSCRIPTEN_BINDINGS(keyvault) {
    emscripten::function("setRecord", &setRecord);
    emscripten::function("getRecord", &getRecord);
    emscripten::function("deleteRecord", &deleteRecord);
    emscripten::function("listRecords", &listRecords);
    emscripten::function("countRecords", &countRecords);
}
