import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  id: number;
  name: string;
  value: number;
}

interface Section {
  id: number;
  name: string;
  items: Item[];
}

const SECTIONS: Section[] = [
  {
    id: 1,
    name: 'Тип 1',
    items: [
      { id: 101, name: 'Item 1', value: 20 },
      { id: 102, name: 'Item 2', value: 30 },
      { id: 103, name: 'Item 3', value: 40 },
      { id: 104, name: 'Item 4', value: 50 },
    ],
  },
  {
    id: 2,
    name: 'Тип 2',
    items: [
      { id: 201, name: 'Item A', value: 10 },
      { id: 202, name: 'Item B', value: 25 },
      { id: 203, name: 'Item C', value: 35 },
      { id: 204, name: 'Item D', value: 45 },
    ],
  },
];

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class MenuComponent implements OnInit {
  sections = SECTIONS;

  currentSection = signal<Section | null>(null);
  selectedIds = signal<Set<number>>(new Set());

  selectedCount = computed(() => {
    const current = this.currentSection();
    if (!current) return 0;
    return current.items.filter((item) => this.selectedIds().has(item.id)).length;
  });

  totalValue = computed(() => {
    const current = this.currentSection();
    if (!current) return 0;
    return current.items
      .filter((item) => this.selectedIds().has(item.id))
      .reduce((sum, item) => sum + item.value, 0);
  });

  ngOnInit() {
    this.currentSection.set(this.sections[0]);
  }

  selectSection(section: Section) {
    this.currentSection.set(section);
  }

  isActive(section: Section): boolean {
    return this.currentSection()?.id === section.id;
  }

  isSelected(itemId: number): boolean {
    return this.selectedIds().has(itemId);
  }

  toggleItem(itemId: number) {
    const newSet = new Set(this.selectedIds());
    if (newSet.has(itemId)) {
      newSet.delete(itemId);
    } else {
      newSet.add(itemId);
    }
    this.selectedIds.set(newSet);
  }
}
