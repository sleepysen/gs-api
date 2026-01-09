import "./init";

import express, { Request, Response } from "express";
import { enka } from "./init";

const app = express();
function cleanText(input: string): string {
    return input
        .replace(/\.nn+/g, " ")
        .replace(/\{LINK#[^}]+\}/g, "")
        .replace(/\{\/LINK\}/g, "")
        .replace(/<color=[^>]+>/g, "")
        .replace(/<\/color>/g, "")
        .replace(/\.n/g, ". ")
        .replace(/\\n+/g, " ")
        .replace(/\n+/g, " ")

        .replace(/\\n+/g, " ")
        .trim();
}

const getCharacter = (id: number) => {
    const result: any = {};
    const character = enka.getCharacterById(id);

    result.name = character.name.toString();
    result.rarity = character.rarity.toString();
    result.element = character.details?.vision.toString();
    result.avatar_icon = character.icon.url?.toString();
    result.card_icon = character.cardIcon.url?.toString();

    result.ascensions = [];

    for (var i = 0; i < 7; i++) {
        const ascension = character.getAscensionData(i);
        if (!ascension) continue;

        result.ascensions[i - 1] = {
            level: ascension.unlockMaxLevel,
            cost: ascension.cost.coin,
            materials: ascension.cost.items.map(item => ({
                name: item.material.name.toString(),
                quantity: item.count,
                icon: item.material.icon?.url,
                rarity: item.material.stars
            }))
        }
    }

    result.description = character.description.toString();
    result.skills = character.skills.map(s => ({
        name: cleanText(s.name.toString().replaceAll("\\", "")),
        description: cleanText(s.description.toString().replaceAll("\\", "")).replaceAll("\\", ""),
        icon: s.icon.url
    }));

    result.constellations = character.constellations.map(c => ({
        name: cleanText(c.name.toString().replaceAll("\\", "")),
        description: cleanText(c.description.toString().replaceAll("\\", "")).replaceAll("\\", ""),
        icon: c.icon.url
    }));

    result.talents = character.passiveTalents.map(t => ({
        name: cleanText(t.name.toString().replaceAll("\\", "")),
        description: cleanText(t.description.toString().replaceAll("\\", "")).replaceAll("\\", ""),
        icon: t.icon?.url
    }));


    return result;
}

app.get("/characters/id/:id", (req: Request, res: Response) => {
    res.json(getCharacter(req.params.id as unknown as number));
});

app.get("/api/sync", (req: Request, res: Response) => {
    enka.syncData();
    res.status(200).json("OK!");
});

export default app;