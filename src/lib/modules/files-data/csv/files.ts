// Files the module's panels, step-through and Predict start with.
export default {
	sales: { 'sales.csv': 'fruit,kilos\napple,3\npear,2\nplum,4\n' },
	people: { 'people.csv': 'name,place\nAda,"Berlin, Germany"\nBo,Paris\n' }
} satisfies Record<string, Record<string, string>>;
