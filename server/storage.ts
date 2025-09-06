// Educational app storage - uses localStorage on frontend
// No server-side user storage needed for this app

export interface IStorage {
  // Add storage methods here if needed for future features
}

export class MemStorage implements IStorage {
  constructor() {
    // Placeholder for future storage needs
  }
}

export const storage = new MemStorage();
