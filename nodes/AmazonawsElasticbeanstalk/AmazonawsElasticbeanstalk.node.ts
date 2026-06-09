import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsElasticbeanstalk implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Elasticbeanstalk',
		name: 'N8nDevAmazonawsElasticbeanstalk',
		icon: { light: 'file:./amazonaws-elasticbeanstalk.png', dark: 'file:./amazonaws-elasticbeanstalk.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'AWS Elastic Beanstalk deploys scalable, fault-tolerant applications on AWS cloud.',
		defaults: { name: 'Amazonaws Elasticbeanstalk' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsElasticbeanstalkApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
