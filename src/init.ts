import { CharacterData, EnkaClient } from "enka-network-api";
import { JSONFilePreset } from "lowdb/node";

//-- DATABASE

type DefaultData = {
    characters: Array<any>;
    users: Array<any>;
};

const defaultData = {
    characters: [],
    users: [],
};

export const db = JSONFilePreset<DefaultData>("./data/db.json", defaultData);

//-- ENKANETWORK API
const Client = new EnkaClient({ cacheDirectory: "./cache" });
Client.cachedAssetsManager.cacheDirectorySetup();


Client.cachedAssetsManager.activateAutoCacheUpdater({
    instant: true, // Run the first update check immediately
    timeout: 12 * 60 * 60 * 1000, // 12 hour interval
    onUpdateStart: async () => {
        console.log("[LOG] Updating Genshin Data...");
    },
    onUpdateEnd: async () => {
        Client.cachedAssetsManager.refreshAllData(); // Refresh memory
        console.log("[LOG] Updating Completed!");
    }
});

export const enka = {
    getCharacterById(id: number): CharacterData {
        return Client.getCharacterById(id);
    },
    getCharacterByName(name: string): CharacterData | null {
        const char = Client.getAllCharacters().find(c => c.name.toString().toLowerCase() === name.toLowerCase());
        return char || null;
    },
    syncData() {
        return Client.cachedAssetsManager.fetchAllContents();
    }
};