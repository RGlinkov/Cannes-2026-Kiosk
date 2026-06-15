// The three event days, assembled from slots and groups.

import {
  day1Slots,
  day2Slots,
  day3Slots
} from './slots'
import {
  day1Groups,
  day2Groups,
  day3Groups
} from './groups'
import { EventSection } from '@/servises/types';

// ==================== SECTIONS ====================
export const day1Section: EventSection = {
  id: 1,
  name: "Day 1",
  title: "Setting the course",
  date: new Date("2026-06-22"),
  isVip: false,
  slots: day1Slots,
  groups: day1Groups
};

export const day2Section: EventSection = {
  id: 2,
  name: "Day 2",
  title: "New Frontiers of Marketing",
  date: new Date("2026-06-23"),
  isVip: false,
  slots: day2Slots,
  groups: day2Groups
};

export const day3Section: EventSection = {
  id: 3,
  name: "Day 3",
  title: "Growth Despite Adversity",
  date: new Date("2026-06-24"),
  isVip: false,
  slots: day3Slots,
  groups: day3Groups
};

// ==================== ALL SECTIONS ====================
export const sections: EventSection[] = [day1Section, day2Section, day3Section];
