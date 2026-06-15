// Agenda part groups (morning / midday / afternoon / ... per day).

import { EventSlotGroup } from "@/servises/types";

// ==================== AGENDA GROUPS ====================
export const seaCruiseGroup: EventSlotGroup = { name: 'Morning', title: 'Exclusive Executive Yacht Cruise', timePeriod: '10:00-12:15'};
export const day1MiddayGroup: EventSlotGroup = { name: 'Midday', title: 'Private Yacht Lunch followed by Sea Cruise', timePeriod: '12:15–13:30'};
export const day1AfternoonGroup: EventSlotGroup = { name: 'Afternoon', title: 'Parallel Activities – Select Your Preferred Track', timePeriod: '15:00 - 18:00'};
export const day1EveningGroup: EventSlotGroup = { name: 'Evening', title: 'Welcome Drinks Reception & Networking', timePeriod: '18:30 - 20:00'};
export const day2EarlyMorningGroup: EventSlotGroup = { name: 'Early Morning', title: 'Executive Breakfast Reception', timePeriod: '07:00–09:00'};
export const day2MorningGroup: EventSlotGroup = { name: 'Morning', title: 'Creativity Fuelled by Insight and AI', timePeriod: '09:00 - 13:30'};
export const day2MiddayGroup: EventSlotGroup = { name: 'Midday', title: 'The New Agentic Discovery Layer', timePeriod: '13:30 - 15:30'};
export const day2AfternoonGroup: EventSlotGroup = { name: 'Afternoon', title: 'Culture, Communities & Real-Time Signals', timePeriod: '15:30 - 17:30'};
export const day2LateafternoonGroup: EventSlotGroup = { name: 'Late afternoon', title: 'New Growth Engines', timePeriod: '17:30 - 19:00'};
export const day2EveningGroup: EventSlotGroup = { name: 'Evening', title: 'Gala Dinner and Party', timePeriod: '19:00-23:00'};
export const day3EarlyMorningGroup: EventSlotGroup = { name: 'Early Morning', title: 'Executive Breakfast Reception', timePeriod: '07:00–09:00'};
export const day3MorningGroup: EventSlotGroup = { name: 'Morning', title: 'Proving Growth When Certainty Is Low', timePeriod: '09:00 - 13:00'};
export const day3MiddayGroup: EventSlotGroup = { name: 'Midday', title: 'From Hindsight to Foresight', timePeriod: '13:00 - 15:00'};
export const day3AfternoonGroup: EventSlotGroup = { name: 'Afternoon', title: 'Resilient, Agile Operating Models', timePeriod: '15:00 - 17:00'};
export const day3LateafternoonGroup: EventSlotGroup = { name: 'Late afternoon', title: 'Trust, Demand & Opportunity in Turbulent Times', timePeriod: '17:00 - 19:00'};
export const day3EveningGroup: EventSlotGroup = { name: 'Evening', title: 'Closing Drinks Reception', timePeriod: '19:00-21:00'};

// ==================== GROUPS PER SECTION ====================
export const day1Groups: EventSlotGroup[] = [seaCruiseGroup, day1MiddayGroup, day1AfternoonGroup, day1EveningGroup];
export const day2Groups: EventSlotGroup[] = [day2EarlyMorningGroup, day2MorningGroup, day2MiddayGroup, day2AfternoonGroup, day2LateafternoonGroup, day2EveningGroup];
export const day3Groups: EventSlotGroup[] = [day3EarlyMorningGroup, day3MorningGroup, day3MiddayGroup, day3AfternoonGroup, day3LateafternoonGroup, day3EveningGroup];
