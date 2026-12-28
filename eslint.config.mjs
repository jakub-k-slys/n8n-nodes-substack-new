import { configWithoutCloudSupport } from '@n8n/node-cli/eslint';

const sanitizedBaseConfig = configWithoutCloudSupport.map((entry) => {
	if (entry == null || typeof entry !== 'object' || !('rules' in entry) || entry.rules == null) {
		return entry;
	}

	const { ['preserve-caught-error']: _removedRule, ...rules } = entry.rules;

	return {
		...entry,
		rules,
	};
});

export default [
	...sanitizedBaseConfig,
	{
		ignores: ['.old/**'],
	},
	{
		files: ['package.json'],
		rules: {
			// The Effect runtime and fast-xml-parser are deliberate runtime
			// dependencies of this package, not incidental ones.
			'@n8n/community-nodes/no-runtime-dependencies': 'off',
		},
	},
	{
		files: ['test/package/*.test.ts'],
		rules: {
			'import-x/no-unresolved': 'off',
		},
	},
	{
		files: [
			'nodes/Gateway/Gateway.node.ts',
			'nodes/FollowingFeed/FollowingFeed.node.ts',
			'nodes/ProfileFeed/ProfileFeed.node.ts',
			'nodes/BatchFeed/BatchFeed.node.ts',
		],
		rules: {
			'n8n-nodes-base/node-dirname-against-convention': 'off',
			'n8n-nodes-base/node-filename-against-convention': 'off',
		},
	},
	{
		// `passThroughPercent` is a 0-100 value picker, not a list of operations.
		files: ['nodes/RandomGate/RandomGate.node.ts'],
		rules: {
			'@n8n/community-nodes/resource-operation-pattern': 'off',
		},
	},
];
