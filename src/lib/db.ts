
import { promises as fs } from 'fs';
import path from 'path';
import type { SiteInfo, AboutContent, Service, Project, Testimonial, NavItem, ContactDetails } from '@/data/constants';

export interface DbData {
    siteInfo: SiteInfo;
    about: AboutContent;
    services: Service[];
    projects: Project[];
    testimonials: Testimonial[];
    navigation: NavItem[];
    contact: ContactDetails;
}

const dbPath = path.join(process.cwd(), 'src', 'data', 'db.json');

export async function readDb(): Promise<DbData> {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Could not read database file:", error);
        throw new Error("Could not read from the database file. Make sure 'src/data/db.json' exists.");
    }
}

export async function writeDb(data: DbData): Promise<void> {
    try {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error("Could not write to database file:", error);
        throw new Error("Could not write to the database file.");
    }
}
