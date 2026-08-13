import { makeAutoObservable } from 'mobx';

export class SelectionStore {
  selectedId: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  select(id: string | null) {
    this.selectedId = id;
  }
}

export const selectionStore = new SelectionStore();
