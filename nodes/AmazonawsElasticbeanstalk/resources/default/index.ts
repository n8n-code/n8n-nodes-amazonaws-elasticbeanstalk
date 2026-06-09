import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET Abort Environment Update",
					"value": "GET Abort Environment Update",
					"action": "GET Abort Environment Update",
					"description": "Cancels in-progress environment configuration update or application version deployment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AbortEnvironmentUpdate"
						}
					}
				},
				{
					"name": "POST Abort Environment Update",
					"value": "POST Abort Environment Update",
					"action": "POST Abort Environment Update",
					"description": "Cancels in-progress environment configuration update or application version deployment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AbortEnvironmentUpdate"
						}
					}
				},
				{
					"name": "GET Apply Environment Managed Action",
					"value": "GET Apply Environment Managed Action",
					"action": "GET Apply Environment Managed Action",
					"description": "Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ApplyEnvironmentManagedAction"
						}
					}
				},
				{
					"name": "POST Apply Environment Managed Action",
					"value": "POST Apply Environment Managed Action",
					"action": "POST Apply Environment Managed Action",
					"description": "Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ApplyEnvironmentManagedAction"
						}
					}
				},
				{
					"name": "GET Associate Environment Operations Role",
					"value": "GET Associate Environment Operations Role",
					"action": "GET Associate Environment Operations Role",
					"description": "Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html\">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=AssociateEnvironmentOperationsRole"
						}
					}
				},
				{
					"name": "POST Associate Environment Operations Role",
					"value": "POST Associate Environment Operations Role",
					"action": "POST Associate Environment Operations Role",
					"description": "Add or change the operations role used by an environment. After this call is made, Elastic Beanstalk uses the associated operations role for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html\">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=AssociateEnvironmentOperationsRole"
						}
					}
				},
				{
					"name": "GET Check DNS Availability",
					"value": "GET Check DNS Availability",
					"action": "GET Check DNS Availability",
					"description": "Checks if the specified CNAME is available.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CheckDNSAvailability"
						}
					}
				},
				{
					"name": "POST Check DNS Availability",
					"value": "POST Check DNS Availability",
					"action": "POST Check DNS Availability",
					"description": "Checks if the specified CNAME is available.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CheckDNSAvailability"
						}
					}
				},
				{
					"name": "GET Compose Environments",
					"value": "GET Compose Environments",
					"action": "GET Compose Environments",
					"description": "Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html\">Compose Environments</a> for details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ComposeEnvironments"
						}
					}
				},
				{
					"name": "POST Compose Environments",
					"value": "POST Compose Environments",
					"action": "POST Compose Environments",
					"description": "Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html\">Compose Environments</a> for details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ComposeEnvironments"
						}
					}
				},
				{
					"name": "GET Create Application",
					"value": "GET Create Application",
					"action": "GET Create Application",
					"description": "Creates an application that has one configuration template named <code>default</code> and no application versions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateApplication"
						}
					}
				},
				{
					"name": "POST Create Application",
					"value": "POST Create Application",
					"action": "POST Create Application",
					"description": "Creates an application that has one configuration template named <code>default</code> and no application versions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateApplication"
						}
					}
				},
				{
					"name": "GET Create Application Version",
					"value": "GET Create Application Version",
					"action": "GET Create Application Version",
					"description": "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateApplicationVersion"
						}
					}
				},
				{
					"name": "POST Create Application Version",
					"value": "POST Create Application Version",
					"action": "POST Create Application Version",
					"description": "<p>Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in AWS CodeCommit, or the output of an AWS CodeBuild build as follows:</p> <p>Specify a commit in an AWS CodeCommit repository with <code>SourceBuildInformation</code>.</p> <p>Specify a build in an AWS CodeBuild with <code>SourceBuildInformation</code> and <code>BuildConfiguration</code>.</p> <p>Specify a source bundle in S3 with <code>SourceBundle</code> </p> <p>Omit both <code>SourceBuildInformation</code> and <code>SourceBundle</code> to use the default sample application.</p> <note> <p>After you create an application version with a specified Amazon S3 bucket and key location, you can't change that Amazon S3 location. If you change the Amazon S3 location, you receive an exception when you attempt to launch an environment from the application version.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateApplicationVersion"
						}
					}
				},
				{
					"name": "GET Create Configuration Template",
					"value": "GET Create Configuration Template",
					"action": "GET Create Configuration Template",
					"description": "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateConfigurationTemplate"
						}
					}
				},
				{
					"name": "POST Create Configuration Template",
					"value": "POST Create Configuration Template",
					"action": "POST Create Configuration Template",
					"description": "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateConfigurationTemplate"
						}
					}
				},
				{
					"name": "GET Create Environment",
					"value": "GET Create Environment",
					"action": "GET Create Environment",
					"description": "Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateEnvironment"
						}
					}
				},
				{
					"name": "POST Create Environment",
					"value": "POST Create Environment",
					"action": "POST Create Environment",
					"description": "Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateEnvironment"
						}
					}
				},
				{
					"name": "GET Create Platform Version",
					"value": "GET Create Platform Version",
					"action": "GET Create Platform Version",
					"description": "Create a new version of your custom platform.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreatePlatformVersion"
						}
					}
				},
				{
					"name": "POST Create Platform Version",
					"value": "POST Create Platform Version",
					"action": "POST Create Platform Version",
					"description": "Create a new version of your custom platform.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreatePlatformVersion"
						}
					}
				},
				{
					"name": "GET Create Storage Location",
					"value": "GET Create Storage Location",
					"action": "GET Create Storage Location",
					"description": "Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=CreateStorageLocation"
						}
					}
				},
				{
					"name": "POST Create Storage Location",
					"value": "POST Create Storage Location",
					"action": "POST Create Storage Location",
					"description": "Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=CreateStorageLocation"
						}
					}
				},
				{
					"name": "GET Delete Application",
					"value": "GET Delete Application",
					"action": "GET Delete Application",
					"description": "<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteApplication"
						}
					}
				},
				{
					"name": "POST Delete Application",
					"value": "POST Delete Application",
					"action": "POST Delete Application",
					"description": "<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteApplication"
						}
					}
				},
				{
					"name": "GET Delete Application Version",
					"value": "GET Delete Application Version",
					"action": "GET Delete Application Version",
					"description": "<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteApplicationVersion"
						}
					}
				},
				{
					"name": "POST Delete Application Version",
					"value": "POST Delete Application Version",
					"action": "POST Delete Application Version",
					"description": "<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteApplicationVersion"
						}
					}
				},
				{
					"name": "GET Delete Configuration Template",
					"value": "GET Delete Configuration Template",
					"action": "GET Delete Configuration Template",
					"description": "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteConfigurationTemplate"
						}
					}
				},
				{
					"name": "POST Delete Configuration Template",
					"value": "POST Delete Configuration Template",
					"action": "POST Delete Configuration Template",
					"description": "<p>Deletes the specified configuration template.</p> <note> <p>When you launch an environment using a configuration template, the environment gets a copy of the template. You can delete or modify the environment's copy of the template without affecting the running environment.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteConfigurationTemplate"
						}
					}
				},
				{
					"name": "GET Delete Environment Configuration",
					"value": "GET Delete Environment Configuration",
					"action": "GET Delete Environment Configuration",
					"description": "<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeleteEnvironmentConfiguration"
						}
					}
				},
				{
					"name": "POST Delete Environment Configuration",
					"value": "POST Delete Environment Configuration",
					"action": "POST Delete Environment Configuration",
					"description": "<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeleteEnvironmentConfiguration"
						}
					}
				},
				{
					"name": "GET Delete Platform Version",
					"value": "GET Delete Platform Version",
					"action": "GET Delete Platform Version",
					"description": "Deletes the specified version of a custom platform.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DeletePlatformVersion"
						}
					}
				},
				{
					"name": "POST Delete Platform Version",
					"value": "POST Delete Platform Version",
					"action": "POST Delete Platform Version",
					"description": "Deletes the specified version of a custom platform.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DeletePlatformVersion"
						}
					}
				},
				{
					"name": "GET Describe Account Attributes",
					"value": "GET Describe Account Attributes",
					"action": "GET Describe Account Attributes",
					"description": "<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeAccountAttributes"
						}
					}
				},
				{
					"name": "POST Describe Account Attributes",
					"value": "POST Describe Account Attributes",
					"action": "POST Describe Account Attributes",
					"description": "<p>Returns attributes related to AWS Elastic Beanstalk that are associated with the calling AWS account.</p> <p>The result currently has one set of attributes—resource quotas.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeAccountAttributes"
						}
					}
				},
				{
					"name": "GET Describe Application Versions",
					"value": "GET Describe Application Versions",
					"action": "GET Describe Application Versions",
					"description": "Retrieve a list of application versions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeApplicationVersions"
						}
					}
				},
				{
					"name": "POST Describe Application Versions",
					"value": "POST Describe Application Versions",
					"action": "POST Describe Application Versions",
					"description": "Retrieve a list of application versions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeApplicationVersions"
						}
					}
				},
				{
					"name": "GET Describe Applications",
					"value": "GET Describe Applications",
					"action": "GET Describe Applications",
					"description": "Returns the descriptions of existing applications.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeApplications"
						}
					}
				},
				{
					"name": "POST Describe Applications",
					"value": "POST Describe Applications",
					"action": "POST Describe Applications",
					"description": "Returns the descriptions of existing applications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeApplications"
						}
					}
				},
				{
					"name": "GET Describe Configuration Options",
					"value": "GET Describe Configuration Options",
					"action": "GET Describe Configuration Options",
					"description": "Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeConfigurationOptions"
						}
					}
				},
				{
					"name": "POST Describe Configuration Options",
					"value": "POST Describe Configuration Options",
					"action": "POST Describe Configuration Options",
					"description": "Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeConfigurationOptions"
						}
					}
				},
				{
					"name": "GET Describe Configuration Settings",
					"value": "GET Describe Configuration Settings",
					"action": "GET Describe Configuration Settings",
					"description": "<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeConfigurationSettings"
						}
					}
				},
				{
					"name": "POST Describe Configuration Settings",
					"value": "POST Describe Configuration Settings",
					"action": "POST Describe Configuration Settings",
					"description": "<p>Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment.</p> <p>When describing the settings for the configuration set associated with a running environment, it is possible to receive two sets of setting descriptions. One is the deployed configuration set, and the other is a draft configuration of an environment that is either in the process of deployment or that failed to deploy.</p> <p>Related Topics</p> <ul> <li> <p> <a>DeleteEnvironmentConfiguration</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeConfigurationSettings"
						}
					}
				},
				{
					"name": "GET Describe Environment Health",
					"value": "GET Describe Environment Health",
					"action": "GET Describe Environment Health",
					"description": "Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEnvironmentHealth"
						}
					}
				},
				{
					"name": "POST Describe Environment Health",
					"value": "POST Describe Environment Health",
					"action": "POST Describe Environment Health",
					"description": "Returns information about the overall health of the specified environment. The <b>DescribeEnvironmentHealth</b> operation is only available with AWS Elastic Beanstalk Enhanced Health.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEnvironmentHealth"
						}
					}
				},
				{
					"name": "GET Describe Environment Managed Action History",
					"value": "GET Describe Environment Managed Action History",
					"action": "GET Describe Environment Managed Action History",
					"description": "Lists an environment's completed and failed managed actions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEnvironmentManagedActionHistory"
						}
					}
				},
				{
					"name": "POST Describe Environment Managed Action History",
					"value": "POST Describe Environment Managed Action History",
					"action": "POST Describe Environment Managed Action History",
					"description": "Lists an environment's completed and failed managed actions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEnvironmentManagedActionHistory"
						}
					}
				},
				{
					"name": "GET Describe Environment Managed Actions",
					"value": "GET Describe Environment Managed Actions",
					"action": "GET Describe Environment Managed Actions",
					"description": "Lists an environment's upcoming and in-progress managed actions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEnvironmentManagedActions"
						}
					}
				},
				{
					"name": "POST Describe Environment Managed Actions",
					"value": "POST Describe Environment Managed Actions",
					"action": "POST Describe Environment Managed Actions",
					"description": "Lists an environment's upcoming and in-progress managed actions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEnvironmentManagedActions"
						}
					}
				},
				{
					"name": "GET Describe Environment Resources",
					"value": "GET Describe Environment Resources",
					"action": "GET Describe Environment Resources",
					"description": "Returns AWS resources for this environment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEnvironmentResources"
						}
					}
				},
				{
					"name": "POST Describe Environment Resources",
					"value": "POST Describe Environment Resources",
					"action": "POST Describe Environment Resources",
					"description": "Returns AWS resources for this environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEnvironmentResources"
						}
					}
				},
				{
					"name": "GET Describe Environments",
					"value": "GET Describe Environments",
					"action": "GET Describe Environments",
					"description": "Returns descriptions for existing environments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEnvironments"
						}
					}
				},
				{
					"name": "POST Describe Environments",
					"value": "POST Describe Environments",
					"action": "POST Describe Environments",
					"description": "Returns descriptions for existing environments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEnvironments"
						}
					}
				},
				{
					"name": "GET Describe Events",
					"value": "GET Describe Events",
					"action": "GET Describe Events",
					"description": "<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeEvents"
						}
					}
				},
				{
					"name": "POST Describe Events",
					"value": "POST Describe Events",
					"action": "POST Describe Events",
					"description": "<p>Returns list of event descriptions matching criteria up to the last 6 weeks.</p> <note> <p>This action returns the most recent 1,000 events from the specified <code>NextToken</code>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeEvents"
						}
					}
				},
				{
					"name": "GET Describe Instances Health",
					"value": "GET Describe Instances Health",
					"action": "GET Describe Instances Health",
					"description": "Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html\">enhanced health reporting</a>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribeInstancesHealth"
						}
					}
				},
				{
					"name": "POST Describe Instances Health",
					"value": "POST Describe Instances Health",
					"action": "POST Describe Instances Health",
					"description": "Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html\">enhanced health reporting</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribeInstancesHealth"
						}
					}
				},
				{
					"name": "GET Describe Platform Version",
					"value": "GET Describe Platform Version",
					"action": "GET Describe Platform Version",
					"description": "<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DescribePlatformVersion"
						}
					}
				},
				{
					"name": "POST Describe Platform Version",
					"value": "POST Describe Platform Version",
					"action": "POST Describe Platform Version",
					"description": "<p>Describes a platform version. Provides full details. Compare to <a>ListPlatformVersions</a>, which provides summary information about a list of platform versions.</p> <p>For definitions of platform version and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DescribePlatformVersion"
						}
					}
				},
				{
					"name": "GET Disassociate Environment Operations Role",
					"value": "GET Disassociate Environment Operations Role",
					"action": "GET Disassociate Environment Operations Role",
					"description": "Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller's permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html\">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=DisassociateEnvironmentOperationsRole"
						}
					}
				},
				{
					"name": "POST Disassociate Environment Operations Role",
					"value": "POST Disassociate Environment Operations Role",
					"action": "POST Disassociate Environment Operations Role",
					"description": "Disassociate the operations role from an environment. After this call is made, Elastic Beanstalk uses the caller's permissions for permissions to downstream services during subsequent calls acting on this environment. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html\">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=DisassociateEnvironmentOperationsRole"
						}
					}
				},
				{
					"name": "GET List Available Solution Stacks",
					"value": "GET List Available Solution Stacks",
					"action": "GET List Available Solution Stacks",
					"description": "Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListAvailableSolutionStacks"
						}
					}
				},
				{
					"name": "POST List Available Solution Stacks",
					"value": "POST List Available Solution Stacks",
					"action": "POST List Available Solution Stacks",
					"description": "Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListAvailableSolutionStacks"
						}
					}
				},
				{
					"name": "GET List Platform Branches",
					"value": "GET List Platform Branches",
					"action": "GET List Platform Branches",
					"description": "<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListPlatformBranches"
						}
					}
				},
				{
					"name": "POST List Platform Branches",
					"value": "POST List Platform Branches",
					"action": "POST List Platform Branches",
					"description": "<p>Lists the platform branches available for your account in an AWS Region. Provides summary information about each platform branch.</p> <p>For definitions of platform branch and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListPlatformBranches"
						}
					}
				},
				{
					"name": "GET List Platform Versions",
					"value": "GET List Platform Versions",
					"action": "GET List Platform Versions",
					"description": "<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListPlatformVersions"
						}
					}
				},
				{
					"name": "POST List Platform Versions",
					"value": "POST List Platform Versions",
					"action": "POST List Platform Versions",
					"description": "<p>Lists the platform versions available for your account in an AWS Region. Provides summary information about each platform version. Compare to <a>DescribePlatformVersion</a>, which provides full details about a single platform version.</p> <p>For definitions of platform version and other platform-related terms, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-glossary.html\">AWS Elastic Beanstalk Platforms Glossary</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListPlatformVersions"
						}
					}
				},
				{
					"name": "GET List Tags For Resource",
					"value": "GET List Tags For Resource",
					"action": "GET List Tags For Resource",
					"description": "<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html\">Tagging Application Resources</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "POST List Tags For Resource",
					"value": "POST List Tags For Resource",
					"action": "POST List Tags For Resource",
					"description": "<p>Return the tags applied to an AWS Elastic Beanstalk resource. The response contains a list of tag key-value pairs.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html\">Tagging Application Resources</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ListTagsForResource"
						}
					}
				},
				{
					"name": "GET Rebuild Environment",
					"value": "GET Rebuild Environment",
					"action": "GET Rebuild Environment",
					"description": "Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RebuildEnvironment"
						}
					}
				},
				{
					"name": "POST Rebuild Environment",
					"value": "POST Rebuild Environment",
					"action": "POST Rebuild Environment",
					"description": "Deletes and recreates all of the AWS resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RebuildEnvironment"
						}
					}
				},
				{
					"name": "GET Request Environment Info",
					"value": "GET Request Environment Info",
					"action": "GET Request Environment Info",
					"description": "<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RequestEnvironmentInfo"
						}
					}
				},
				{
					"name": "POST Request Environment Info",
					"value": "POST Request Environment Info",
					"action": "POST Request Environment Info",
					"description": "<p>Initiates a request to compile the specified type of information of the deployed environment.</p> <p> Setting the <code>InfoType</code> to <code>tail</code> compiles the last lines from the application server log files of every Amazon EC2 instance in your environment. </p> <p> Setting the <code>InfoType</code> to <code>bundle</code> compresses the application server log files for every Amazon EC2 instance into a <code>.zip</code> file. Legacy and .NET containers do not support bundle logs. </p> <p> Use <a>RetrieveEnvironmentInfo</a> to obtain the set of logs. </p> <p>Related Topics</p> <ul> <li> <p> <a>RetrieveEnvironmentInfo</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RequestEnvironmentInfo"
						}
					}
				},
				{
					"name": "GET Restart App Server",
					"value": "GET Restart App Server",
					"action": "GET Restart App Server",
					"description": "Causes the environment to restart the application container server running on each Amazon EC2 instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RestartAppServer"
						}
					}
				},
				{
					"name": "POST Restart App Server",
					"value": "POST Restart App Server",
					"action": "POST Restart App Server",
					"description": "Causes the environment to restart the application container server running on each Amazon EC2 instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RestartAppServer"
						}
					}
				},
				{
					"name": "GET Retrieve Environment Info",
					"value": "GET Retrieve Environment Info",
					"action": "GET Retrieve Environment Info",
					"description": "<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=RetrieveEnvironmentInfo"
						}
					}
				},
				{
					"name": "POST Retrieve Environment Info",
					"value": "POST Retrieve Environment Info",
					"action": "POST Retrieve Environment Info",
					"description": "<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=RetrieveEnvironmentInfo"
						}
					}
				},
				{
					"name": "GET Swap Environment CNAM Es",
					"value": "GET Swap Environment CNAM Es",
					"action": "GET Swap Environment CNAM Es",
					"description": "Swaps the CNAMEs of two environments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=SwapEnvironmentCNAMEs"
						}
					}
				},
				{
					"name": "POST Swap Environment CNAM Es",
					"value": "POST Swap Environment CNAM Es",
					"action": "POST Swap Environment CNAM Es",
					"description": "Swaps the CNAMEs of two environments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=SwapEnvironmentCNAMEs"
						}
					}
				},
				{
					"name": "GET Terminate Environment",
					"value": "GET Terminate Environment",
					"action": "GET Terminate Environment",
					"description": "Terminates the specified environment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=TerminateEnvironment"
						}
					}
				},
				{
					"name": "POST Terminate Environment",
					"value": "POST Terminate Environment",
					"action": "POST Terminate Environment",
					"description": "Terminates the specified environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=TerminateEnvironment"
						}
					}
				},
				{
					"name": "GET Update Application",
					"value": "GET Update Application",
					"action": "GET Update Application",
					"description": "<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateApplication"
						}
					}
				},
				{
					"name": "POST Update Application",
					"value": "POST Update Application",
					"action": "POST Update Application",
					"description": "<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateApplication"
						}
					}
				},
				{
					"name": "GET Update Application Resource Lifecycle",
					"value": "GET Update Application Resource Lifecycle",
					"action": "GET Update Application Resource Lifecycle",
					"description": "Modifies lifecycle settings for an application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateApplicationResourceLifecycle"
						}
					}
				},
				{
					"name": "POST Update Application Resource Lifecycle",
					"value": "POST Update Application Resource Lifecycle",
					"action": "POST Update Application Resource Lifecycle",
					"description": "Modifies lifecycle settings for an application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateApplicationResourceLifecycle"
						}
					}
				},
				{
					"name": "GET Update Application Version",
					"value": "GET Update Application Version",
					"action": "GET Update Application Version",
					"description": "<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateApplicationVersion"
						}
					}
				},
				{
					"name": "POST Update Application Version",
					"value": "POST Update Application Version",
					"action": "POST Update Application Version",
					"description": "<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateApplicationVersion"
						}
					}
				},
				{
					"name": "GET Update Configuration Template",
					"value": "GET Update Configuration Template",
					"action": "GET Update Configuration Template",
					"description": "<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateConfigurationTemplate"
						}
					}
				},
				{
					"name": "POST Update Configuration Template",
					"value": "POST Update Configuration Template",
					"action": "POST Update Configuration Template",
					"description": "<p>Updates the specified configuration template to have the specified properties or configuration option values.</p> <note> <p>If a property (for example, <code>ApplicationName</code>) is not provided, its value remains unchanged. To clear such properties, specify an empty string.</p> </note> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateConfigurationTemplate"
						}
					}
				},
				{
					"name": "GET Update Environment",
					"value": "GET Update Environment",
					"action": "GET Update Environment",
					"description": "<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateEnvironment"
						}
					}
				},
				{
					"name": "POST Update Environment",
					"value": "POST Update Environment",
					"action": "POST Update Environment",
					"description": "<p>Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment.</p> <p> Attempting to update both the release and configuration is not allowed and AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. </p> <p> When updating the configuration settings to a new template or individual settings, a draft configuration is created and <a>DescribeConfigurationSettings</a> for this environment returns two setting descriptions with different <code>DeploymentStatus</code> values. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateEnvironment"
						}
					}
				},
				{
					"name": "GET Update Tags For Resource",
					"value": "GET Update Tags For Resource",
					"action": "GET Update Tags For Resource",
					"description": "<p>Update the list of tags applied to an AWS Elastic Beanstalk resource. Two lists can be passed: <code>TagsToAdd</code> for tags to add or update, and <code>TagsToRemove</code>.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html\">Tagging Application Resources</a>.</p> <p>If you create a custom IAM user policy to control permission to this operation, specify one of the following two virtual actions (or both) instead of the API operation name:</p> <dl> <dt>elasticbeanstalk:AddTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tags to add in the <code>TagsToAdd</code> parameter.</p> </dd> <dt>elasticbeanstalk:RemoveTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tag keys to remove in the <code>TagsToRemove</code> parameter.</p> </dd> </dl> <p>For details about creating a custom user policy, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.iam.managed-policies.html#AWSHowTo.iam.policies\">Creating a Custom User Policy</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=UpdateTagsForResource"
						}
					}
				},
				{
					"name": "POST Update Tags For Resource",
					"value": "POST Update Tags For Resource",
					"action": "POST Update Tags For Resource",
					"description": "<p>Update the list of tags applied to an AWS Elastic Beanstalk resource. Two lists can be passed: <code>TagsToAdd</code> for tags to add or update, and <code>TagsToRemove</code>.</p> <p>Elastic Beanstalk supports tagging of all of its resources. For details about resource tagging, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-tagging-resources.html\">Tagging Application Resources</a>.</p> <p>If you create a custom IAM user policy to control permission to this operation, specify one of the following two virtual actions (or both) instead of the API operation name:</p> <dl> <dt>elasticbeanstalk:AddTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tags to add in the <code>TagsToAdd</code> parameter.</p> </dd> <dt>elasticbeanstalk:RemoveTags</dt> <dd> <p>Controls permission to call <code>UpdateTagsForResource</code> and pass a list of tag keys to remove in the <code>TagsToRemove</code> parameter.</p> </dd> </dl> <p>For details about creating a custom user policy, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.iam.managed-policies.html#AWSHowTo.iam.policies\">Creating a Custom User Policy</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=UpdateTagsForResource"
						}
					}
				},
				{
					"name": "GET Validate Configuration Settings",
					"value": "GET Validate Configuration Settings",
					"action": "GET Validate Configuration Settings",
					"description": "<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/#Action=ValidateConfigurationSettings"
						}
					}
				},
				{
					"name": "POST Validate Configuration Settings",
					"value": "POST Validate Configuration Settings",
					"action": "POST Validate Configuration Settings",
					"description": "<p>Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid.</p> <p>This action returns a list of messages indicating any errors or warnings associated with the selection of option values.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#Action=ValidateConfigurationSettings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /#Action=AbortEnvironmentUpdate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "This specifies the ID of the environment with the in-progress update that you want to cancel.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "This specifies the name of the environment with the in-progress update that you want to cancel.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AbortEnvironmentUpdate",
			"type": "options",
			"options": [
				{
					"name": "Abort Environment Update",
					"value": "AbortEnvironmentUpdate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AbortEnvironmentUpdate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AbortEnvironmentUpdate",
			"type": "options",
			"options": [
				{
					"name": "Abort Environment Update",
					"value": "AbortEnvironmentUpdate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AbortEnvironmentUpdate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Abort Environment Update"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ApplyEnvironmentManagedAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "The name of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "The environment ID of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Action ID",
			"name": "ActionId",
			"required": true,
			"description": "The action ID of the scheduled managed action to execute.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ActionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ApplyEnvironmentManagedAction",
			"type": "options",
			"options": [
				{
					"name": "Apply Environment Managed Action",
					"value": "ApplyEnvironmentManagedAction"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ApplyEnvironmentManagedAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ApplyEnvironmentManagedAction",
			"type": "options",
			"options": [
				{
					"name": "Apply Environment Managed Action",
					"value": "ApplyEnvironmentManagedAction"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ApplyEnvironmentManagedAction<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Apply Environment Managed Action"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=AssociateEnvironmentOperationsRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"required": true,
			"description": "The name of the environment to which to set the operations role.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Operations Role",
			"name": "OperationsRole",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationsRole",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AssociateEnvironmentOperationsRole",
			"type": "options",
			"options": [
				{
					"name": "Associate Environment Operations Role",
					"value": "AssociateEnvironmentOperationsRole"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AssociateEnvironmentOperationsRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "AssociateEnvironmentOperationsRole",
			"type": "options",
			"options": [
				{
					"name": "Associate Environment Operations Role",
					"value": "AssociateEnvironmentOperationsRole"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=AssociateEnvironmentOperationsRole<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Associate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CheckDNSAvailability",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "CNAME Prefix",
			"name": "CNAMEPrefix",
			"required": true,
			"description": "The prefix used when this CNAME is reserved.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CNAMEPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CheckDNSAvailability",
			"type": "options",
			"options": [
				{
					"name": "Check DNS Availability",
					"value": "CheckDNSAvailability"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CheckDNSAvailability",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CheckDNSAvailability",
			"type": "options",
			"options": [
				{
					"name": "Check DNS Availability",
					"value": "CheckDNSAvailability"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CheckDNSAvailability<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check DNS Availability"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ComposeEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "The name of the application to which the specified source bundles belong.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"description": "The name of the group to which the target environments belong. Specify a group name only if the environment name defined in each target environment's manifest ends with a + (plus) character. See <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html\">Environment Manifest (env.yaml)</a> for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Version Labels",
			"name": "VersionLabels",
			"description": "A list of version labels, specifying one or more application source bundles that belong to the target application. Each source bundle must include an environment manifest that specifies the name of the environment and the name of the solution stack to use, and optionally can specify environment links to create.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabels",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ComposeEnvironments",
			"type": "options",
			"options": [
				{
					"name": "Compose Environments",
					"value": "ComposeEnvironments"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ComposeEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ComposeEnvironments",
			"type": "options",
			"options": [
				{
					"name": "Compose Environments",
					"value": "ComposeEnvironments"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ComposeEnvironments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Compose Environments"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application. Must be unique within your account.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "Your description of the application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Resource Lifecycle Config",
			"name": "ResourceLifecycleConfig",
			"description": "Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.",
			"default": "{\n  \"VersionLifecycleConfig\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceLifecycleConfig",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>Specifies the tags applied to the application.</p> <p>Elastic Beanstalk applies these tags only to the application. Environments that you create in the application don't inherit the tags.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateApplication",
			"type": "options",
			"options": [
				{
					"name": "Create Application",
					"value": "CreateApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateApplication",
			"type": "options",
			"options": [
				{
					"name": "Create Application",
					"value": "CreateApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateApplication<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": " The name of the application. If no application is found with this name, and <code>AutoCreateApplication</code> is <code>false</code>, returns an <code>InvalidParameterValue</code> error. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"required": true,
			"description": "<p>A label identifying this version.</p> <p>Constraint: Must be unique per application. If an application version already exists with this label for the specified application, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A description of this application version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Source Build Information",
			"name": "SourceBuildInformation",
			"description": "Specify a commit in an AWS CodeCommit Git repository to use as the source code for the application version.",
			"default": "{\n  \"SourceRepository\": {},\n  \"SourceLocation\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceBuildInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Source Bundle",
			"name": "SourceBundle",
			"description": "<p>The Amazon S3 bucket and key that identify the location of the source bundle for this version.</p> <note> <p>The Amazon S3 bucket must be in the same region as the environment.</p> </note> <p>Specify a source bundle in S3 or a commit in an AWS CodeCommit repository (with <code>SourceBuildInformation</code>), but not both. If neither <code>SourceBundle</code> nor <code>SourceBuildInformation</code> are provided, Elastic Beanstalk uses a sample application.</p>",
			"default": "{\n  \"S3Key\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceBundle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Build Configuration",
			"name": "BuildConfiguration",
			"description": "Settings for an AWS CodeBuild build.",
			"default": "{\n  \"CodeBuildServiceRole\": {},\n  \"ComputeType\": {},\n  \"Image\": {},\n  \"TimeoutInMinutes\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "BuildConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Auto Create Application",
			"name": "AutoCreateApplication",
			"description": "Set to <code>true</code> to create an application with the specified name if it doesn't already exist.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "AutoCreateApplication",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Process",
			"name": "Process",
			"description": "<p>Pre-processes and validates the environment manifest (<code>env.yaml</code>) and configuration files (<code>*.config</code> files in the <code>.ebextensions</code> folder) in the source bundle. Validating configuration files can identify issues prior to deploying the application version to an environment.</p> <p>You must turn processing on for application versions that you create using AWS CodeBuild or AWS CodeCommit. For application versions built from a source bundle in Amazon S3, processing is optional.</p> <note> <p>The <code>Process</code> option validates Elastic Beanstalk configuration files. It doesn't validate your application's configuration files, like proxy server or Docker configuration.</p> </note>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "Process",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>Specifies the tags applied to the application version.</p> <p>Elastic Beanstalk applies these tags only to the application version. Environments that use the application version don't inherit the tags.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Create Application Version",
					"value": "CreateApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Create Application Version",
					"value": "CreateApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateApplicationVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the Elastic Beanstalk application to associate with this configuration template.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"required": true,
			"description": "<p>The name of the configuration template.</p> <p>Constraint: This name must be unique per application.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Solution Stack Name",
			"name": "SolutionStackName",
			"description": "<p>The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, <code>64bit Amazon Linux 2013.09 running Tomcat 7 Java 7</code>. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html\">Supported Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <p>You must specify <code>SolutionStackName</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SourceConfiguration</code>.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_ListAvailableSolutionStacks.html\"> <code>ListAvailableSolutionStacks</code> </a> API to obtain a list of available solution stacks.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SolutionStackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "<p>The Amazon Resource Name (ARN) of the custom platform. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html\"> Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Source Configuration",
			"name": "SourceConfiguration",
			"description": "<p>An Elastic Beanstalk configuration template to base this one on. If specified, Elastic Beanstalk uses the configuration values from the specified configuration template to create a new configuration.</p> <p>Values specified in <code>OptionSettings</code> override any values obtained from the <code>SourceConfiguration</code>.</p> <p>You must specify <code>SourceConfiguration</code> if you don't specify <code>PlatformArn</code>, <code>EnvironmentId</code>, or <code>SolutionStackName</code>.</p> <p>Constraint: If both solution stack name and source configuration are specified, the solution stack of the source configuration template must match the specified solution stack name.</p>",
			"default": "{\n  \"TemplateName\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "The ID of an environment whose settings you want to use to create the configuration template. You must specify <code>EnvironmentId</code> if you don't specify <code>PlatformArn</code>, <code>SolutionStackName</code>, or <code>SourceConfiguration</code>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "An optional description for this configuration.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"description": "Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html\">Option Values</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "Specifies the tags applied to the configuration template.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Create Configuration Template",
					"value": "CreateConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Create Configuration Template",
					"value": "CreateConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateConfigurationTemplate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application that is associated with this environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>A unique name for the environment.</p> <p>Constraint: Must be from 4 to 40 characters in length. The name can contain only letters, numbers, and hyphens. It can't start or end with a hyphen. This name must be unique within a region in your account. If the specified name already exists in the region, Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>If you don't specify the <code>CNAMEPrefix</code> parameter, the environment name becomes part of the CNAME, and therefore part of the visible URL for your application.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"description": "The name of the group to which the target environment belongs. Specify a group name only if the environment's name is specified in an environment manifest and not with the environment name parameter. See <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html\">Environment Manifest (env.yaml)</a> for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "Your description for this environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "CNAME Prefix",
			"name": "CNAMEPrefix",
			"description": "If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "CNAMEPrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Tier",
			"name": "Tier",
			"description": "Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.",
			"default": "{\n  \"Type\": {},\n  \"Version\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "Specifies the tags applied to resources in the environment.",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"description": "<p>The name of the application version to deploy.</p> <p>Default: If not specified, Elastic Beanstalk attempts to deploy the sample application.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "<p>The name of the Elastic Beanstalk configuration template to use with the environment.</p> <note> <p>If you specify <code>TemplateName</code>, then don't specify <code>SolutionStackName</code>.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Solution Stack Name",
			"name": "SolutionStackName",
			"description": "<p>The name of an Elastic Beanstalk solution stack (platform version) to use with the environment. If specified, Elastic Beanstalk sets the configuration values to the default values associated with the specified solution stack. For a list of current solution stacks, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/platforms/platforms-supported.html\">Elastic Beanstalk Supported Platforms</a> in the <i>AWS Elastic Beanstalk Platforms</i> guide.</p> <note> <p>If you specify <code>SolutionStackName</code>, don't specify <code>PlatformArn</code> or <code>TemplateName</code>.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SolutionStackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "<p>The Amazon Resource Name (ARN) of the custom platform to use with the environment. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html\">Custom Platforms</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.</p> <note> <p>If you specify <code>PlatformArn</code>, don't specify <code>SolutionStackName</code>.</p> </note>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"description": "If specified, AWS Elastic Beanstalk sets the specified configuration options to the requested value in the configuration set for the new environment. These override the values obtained from the solution stack or the configuration template.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Options To Remove",
			"name": "OptionsToRemove",
			"description": "A list of custom user-defined configuration options to remove from the configuration set for this new environment.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionsToRemove",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Operations Role",
			"name": "OperationsRole",
			"description": "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role. If specified, Elastic Beanstalk uses the operations role for permissions to downstream services during this call and during subsequent calls acting on this environment. To specify an operations role, you must have the <code>iam:PassRole</code> permission for the role. For more information, see <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/iam-operationsrole.html\">Operations roles</a> in the <i>AWS Elastic Beanstalk Developer Guide</i>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "OperationsRole",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Create Environment",
					"value": "CreateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Create Environment",
					"value": "CreateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateEnvironment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreatePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Platform Name",
			"name": "PlatformName",
			"required": true,
			"description": "The name of your custom platform.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Platform Version",
			"name": "PlatformVersion",
			"required": true,
			"description": "The number, such as 1.0.2, for the new platform version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Platform Definition Bundle",
			"name": "PlatformDefinitionBundle",
			"required": true,
			"description": "The location of the platform definition archive in Amazon S3.",
			"default": "{\n  \"S3Key\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformDefinitionBundle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "The name of the builder environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"description": "The configuration option settings to apply to the builder environment.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"description": "<p>Specifies the tags applied to the new platform version.</p> <p>Elastic Beanstalk applies these tags only to the platform version. Environments that you create using the platform version don't inherit the tags.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreatePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Create Platform Version",
					"value": "CreatePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreatePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreatePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Create Platform Version",
					"value": "CreatePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreatePlatformVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Platform Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=CreateStorageLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStorageLocation",
			"type": "options",
			"options": [
				{
					"name": "Create Storage Location",
					"value": "CreateStorageLocation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=CreateStorageLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "CreateStorageLocation",
			"type": "options",
			"options": [
				{
					"name": "Create Storage Location",
					"value": "CreateStorageLocation"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Storage Location"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Terminate Env By Force",
			"name": "TerminateEnvByForce",
			"description": "When set to true, running environments will be terminated before deleting the application.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "TerminateEnvByForce",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteApplication",
			"type": "options",
			"options": [
				{
					"name": "Delete Application",
					"value": "DeleteApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteApplication",
			"type": "options",
			"options": [
				{
					"name": "Delete Application",
					"value": "DeleteApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteApplication<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application to which the version belongs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"required": true,
			"description": "The label of the version to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Delete Source Bundle",
			"name": "DeleteSourceBundle",
			"description": "Set to <code>true</code> to delete the source bundle from your storage bucket. Otherwise, the application version is deleted only from Elastic Beanstalk and the source bundle remains in Amazon S3.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "DeleteSourceBundle",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Delete Application Version",
					"value": "DeleteApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Delete Application Version",
					"value": "DeleteApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteApplicationVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Application Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application to delete the configuration template from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"required": true,
			"description": "The name of the configuration template to delete.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Delete Configuration Template",
					"value": "DeleteConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Delete Configuration Template",
					"value": "DeleteConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteConfigurationTemplate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeleteEnvironmentConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application the environment is associated with.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"required": true,
			"description": "The name of the environment to delete the draft configuration from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteEnvironmentConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Delete Environment Configuration",
					"value": "DeleteEnvironmentConfiguration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteEnvironmentConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeleteEnvironmentConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Delete Environment Configuration",
					"value": "DeleteEnvironmentConfiguration"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeleteEnvironmentConfiguration<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Environment Configuration"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DeletePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "The ARN of the version of the custom platform.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeletePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Delete Platform Version",
					"value": "DeletePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeletePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DeletePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Delete Platform Version",
					"value": "DeletePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DeletePlatformVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Delete Platform Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeAccountAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Attributes",
					"value": "DescribeAccountAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeAccountAttributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeAccountAttributes",
			"type": "options",
			"options": [
				{
					"name": "Describe Account Attributes",
					"value": "DescribeAccountAttributes"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Account Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeApplicationVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "Specify an application name to show only application versions for that application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Version Labels",
			"name": "VersionLabels",
			"description": "Specify a version label to show a specific application version.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabels",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p>For a paginated request. Specify a maximum number of application versions to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available application versions are retrieved in a single response.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeApplicationVersions",
			"type": "options",
			"options": [
				{
					"name": "Describe Application Versions",
					"value": "DescribeApplicationVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeApplicationVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeApplicationVersions",
			"type": "options",
			"options": [
				{
					"name": "Describe Application Versions",
					"value": "DescribeApplicationVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeApplicationVersions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Application Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Application Names",
			"name": "ApplicationNames",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to only include those with the specified names.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeApplications",
			"type": "options",
			"options": [
				{
					"name": "Describe Applications",
					"value": "DescribeApplications"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeApplications",
			"type": "options",
			"options": [
				{
					"name": "Describe Applications",
					"value": "DescribeApplications"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeApplications<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Applications"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeConfigurationOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "The name of the application associated with the configuration template or environment. Only needed if you want to describe the configuration options associated with either the configuration template or environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "The name of the configuration template whose configuration options you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "The name of the environment whose configuration options you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Solution Stack Name",
			"name": "SolutionStackName",
			"description": "The name of the solution stack whose configuration options you want to describe.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SolutionStackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "The ARN of the custom platform.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Options",
			"name": "Options",
			"description": "If specified, restricts the descriptions to only the specified options.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Options",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeConfigurationOptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Configuration Options",
					"value": "DescribeConfigurationOptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeConfigurationOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeConfigurationOptions",
			"type": "options",
			"options": [
				{
					"name": "Describe Configuration Options",
					"value": "DescribeConfigurationOptions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeConfigurationOptions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Options"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeConfigurationSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The application for the environment or configuration template.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "<p>The name of the configuration template to describe.</p> <p> Conditional: You must specify either this parameter or an EnvironmentName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns a <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to describe.</p> <p> Condition: You must specify either this or a TemplateName, but not both. If you specify both, AWS Elastic Beanstalk returns an <code>InvalidParameterCombination</code> error. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeConfigurationSettings",
			"type": "options",
			"options": [
				{
					"name": "Describe Configuration Settings",
					"value": "DescribeConfigurationSettings"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeConfigurationSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeConfigurationSettings",
			"type": "options",
			"options": [
				{
					"name": "Describe Configuration Settings",
					"value": "DescribeConfigurationSettings"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeConfigurationSettings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEnvironmentHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>Specify the environment by name.</p> <p>You must specify either this or an EnvironmentName, or both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>Specify the environment by ID.</p> <p>You must specify either this or an EnvironmentName, or both.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Attribute Names",
			"name": "AttributeNames",
			"description": "Specify the response elements to return. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns the name of the environment.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AttributeNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Health",
					"value": "DescribeEnvironmentHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Health",
					"value": "DescribeEnvironmentHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentHealth<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Health"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEnvironmentManagedActionHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "The environment ID of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "The name of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "The pagination token returned by a previous request.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "The maximum number of items to return for a single request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentManagedActionHistory",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Managed Action History",
					"value": "DescribeEnvironmentManagedActionHistory"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentManagedActionHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentManagedActionHistory",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Managed Action History",
					"value": "DescribeEnvironmentManagedActionHistory"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentManagedActionHistory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Action History"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEnvironmentManagedActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "The name of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "The environment ID of the target environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "To show only actions with a particular status, specify a status.",
			"default": "Scheduled",
			"type": "options",
			"options": [
				{
					"name": "Scheduled",
					"value": "Scheduled"
				},
				{
					"name": "Pending",
					"value": "Pending"
				},
				{
					"name": "Running",
					"value": "Running"
				},
				{
					"name": "Unknown",
					"value": "Unknown"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentManagedActions",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Managed Actions",
					"value": "DescribeEnvironmentManagedActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentManagedActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentManagedActions",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Managed Actions",
					"value": "DescribeEnvironmentManagedActions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentManagedActions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Managed Actions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEnvironmentResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to retrieve AWS resource usage data.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentResources",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Resources",
					"value": "DescribeEnvironmentResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironmentResources",
			"type": "options",
			"options": [
				{
					"name": "Describe Environment Resources",
					"value": "DescribeEnvironmentResources"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironmentResources<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environment Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that are associated with this application version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Environment Ids",
			"name": "EnvironmentIds",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified IDs.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentIds",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Environment Names",
			"name": "EnvironmentNames",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those that have the specified names.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Include Deleted",
			"name": "IncludeDeleted",
			"description": "<p>Indicates whether to include deleted environments:</p> <p> <code>true</code>: Environments that have been deleted after <code>IncludedDeletedBackTo</code> are displayed.</p> <p> <code>false</code>: Do not include deleted environments.</p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludeDeleted",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Included Deleted Back To",
			"name": "IncludedDeletedBackTo",
			"description": " If specified when <code>IncludeDeleted</code> is set to <code>true</code>, then environments deleted after this date are displayed. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "IncludedDeletedBackTo",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "<p>For a paginated request. Specify a maximum number of environments to include in each response.</p> <p>If no <code>MaxRecords</code> is specified, all available environments are retrieved in a single response.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironments",
			"type": "options",
			"options": [
				{
					"name": "Describe Environments",
					"value": "DescribeEnvironments"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEnvironments",
			"type": "options",
			"options": [
				{
					"name": "Describe Environments",
					"value": "DescribeEnvironments"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEnvironments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Environments"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to include only those associated with this application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this application version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that are associated with this environment configuration.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "The ARN of a custom platform version. If specified, AWS Elastic Beanstalk restricts the returned descriptions to those associated with this custom platform version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "RequestId",
			"description": "If specified, AWS Elastic Beanstalk restricts the described events to include only those associated with this request ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "RequestId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Severity",
			"name": "Severity",
			"description": "If specified, limits the events returned from this call to include only those with the specified severity or higher.",
			"default": "TRACE",
			"type": "options",
			"options": [
				{
					"name": "TRACE",
					"value": "TRACE"
				},
				{
					"name": "DEBUG",
					"value": "DEBUG"
				},
				{
					"name": "INFO",
					"value": "INFO"
				},
				{
					"name": "WARN",
					"value": "WARN"
				},
				{
					"name": "ERROR",
					"value": "ERROR"
				},
				{
					"name": "FATAL",
					"value": "FATAL"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Severity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"description": "If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur on or after this time.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "StartTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"description": " If specified, AWS Elastic Beanstalk restricts the returned descriptions to those that occur up to, but not including, the <code>EndTime</code>. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EndTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Specifies the maximum number of events that can be returned, beginning with the most recent event.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token. If specified, the events return the next batch of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Events",
					"value": "DescribeEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeEvents",
			"type": "options",
			"options": [
				{
					"name": "Describe Events",
					"value": "DescribeEvents"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeEvents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Events"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribeInstancesHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "Specify the AWS Elastic Beanstalk environment by name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "Specify the AWS Elastic Beanstalk environment by ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Attribute Names",
			"name": "AttributeNames",
			"description": "Specifies the response elements you wish to receive. To retrieve all attributes, set to <code>All</code>. If no attribute names are specified, returns a list of instances.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AttributeNames",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Specify the pagination token returned by a previous call.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeInstancesHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Instances Health",
					"value": "DescribeInstancesHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeInstancesHealth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribeInstancesHealth",
			"type": "options",
			"options": [
				{
					"name": "Describe Instances Health",
					"value": "DescribeInstancesHealth"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribeInstancesHealth<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Instances Health"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DescribePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "The ARN of the platform version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Describe Platform Version",
					"value": "DescribePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePlatformVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DescribePlatformVersion",
			"type": "options",
			"options": [
				{
					"name": "Describe Platform Version",
					"value": "DescribePlatformVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DescribePlatformVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Describe Platform Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=DisassociateEnvironmentOperationsRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"required": true,
			"description": "The name of the environment from which to disassociate the operations role.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisassociateEnvironmentOperationsRole",
			"type": "options",
			"options": [
				{
					"name": "Disassociate Environment Operations Role",
					"value": "DisassociateEnvironmentOperationsRole"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisassociateEnvironmentOperationsRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "DisassociateEnvironmentOperationsRole",
			"type": "options",
			"options": [
				{
					"name": "Disassociate Environment Operations Role",
					"value": "DisassociateEnvironmentOperationsRole"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=DisassociateEnvironmentOperationsRole<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Disassociate Environment Operations Role"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListAvailableSolutionStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListAvailableSolutionStacks",
			"type": "options",
			"options": [
				{
					"name": "List Available Solution Stacks",
					"value": "ListAvailableSolutionStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListAvailableSolutionStacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListAvailableSolutionStacks",
			"type": "options",
			"options": [
				{
					"name": "List Available Solution Stacks",
					"value": "ListAvailableSolutionStacks"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Available Solution Stacks"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListPlatformBranches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "<p>Criteria for restricting the resulting list of platform branches. The filter is evaluated as a logical conjunction (AND) of the separate <code>SearchFilter</code> terms.</p> <p>The following list shows valid attribute values for each of the <code>SearchFilter</code> terms. Most operators take a single value. The <code>in</code> and <code>not_in</code> operators can take multiple values.</p> <ul> <li> <p> <code>Attribute = BranchName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = LifecycleState</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>in</code> | <code>not_in</code> </p> </li> <li> <p> <code>Values</code>: <code>beta</code> | <code>supported</code> | <code>deprecated</code> | <code>retired</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = PlatformName</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> | <code>begins_with</code> | <code>ends_with</code> | <code>contains</code> | <code>in</code> | <code>not_in</code> </p> </li> </ul> </li> <li> <p> <code>Attribute = TierType</code>:</p> <ul> <li> <p> <code>Operator</code>: <code>=</code> | <code>!=</code> </p> </li> <li> <p> <code>Values</code>: <code>WebServer/Standard</code> | <code>Worker/SQS/HTTP</code> </p> </li> </ul> </li> </ul> <p>Array size: limited to 10 <code>SearchFilter</code> objects.</p> <p>Within each <code>SearchFilter</code> item, the <code>Values</code> array is limited to 10 items.</p>",
			"default": "[\n  {\n    \"Operator\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "The maximum number of platform branch values returned in one call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListPlatformBranches",
			"type": "options",
			"options": [
				{
					"name": "List Platform Branches",
					"value": "ListPlatformBranches"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListPlatformBranches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListPlatformBranches",
			"type": "options",
			"options": [
				{
					"name": "List Platform Branches",
					"value": "ListPlatformBranches"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListPlatformBranches<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Branches"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListPlatformVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"description": "Criteria for restricting the resulting list of platform versions. The filter is interpreted as a logical conjunction (AND) of the separate <code>PlatformFilter</code> terms.",
			"default": "[\n  {\n    \"Operator\": {},\n    \"Values\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Filters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "The maximum number of platform version values returned in one call.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "<p>For a paginated request. Specify a token from a previous response page to retrieve the next response page. All other parameter values must be identical to the ones specified in the initial request.</p> <p>If no <code>NextToken</code> is specified, the first page is retrieved.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListPlatformVersions",
			"type": "options",
			"options": [
				{
					"name": "List Platform Versions",
					"value": "ListPlatformVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListPlatformVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Records",
			"name": "MaxRecords",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxRecords",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListPlatformVersions",
			"type": "options",
			"options": [
				{
					"name": "List Platform Versions",
					"value": "ListPlatformVersions"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListPlatformVersions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Platform Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"required": true,
			"description": "<p>The Amazon Resource Name (ARN) of the resouce for which a tag list is requested.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "List Tags For Resource",
					"value": "ListTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ListTagsForResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RebuildEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to rebuild.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RebuildEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Rebuild Environment",
					"value": "RebuildEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RebuildEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RebuildEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Rebuild Environment",
					"value": "RebuildEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RebuildEnvironment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Rebuild Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RequestEnvironmentInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment of the requested data.</p> <p>If no such environment is found, <code>RequestEnvironmentInfo</code> returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Info Type",
			"name": "InfoType",
			"required": true,
			"description": "The type of information to request.",
			"default": "tail",
			"type": "options",
			"options": [
				{
					"name": "Tail",
					"value": "tail"
				},
				{
					"name": "Bundle",
					"value": "bundle"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "InfoType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RequestEnvironmentInfo",
			"type": "options",
			"options": [
				{
					"name": "Request Environment Info",
					"value": "RequestEnvironmentInfo"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RequestEnvironmentInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RequestEnvironmentInfo",
			"type": "options",
			"options": [
				{
					"name": "Request Environment Info",
					"value": "RequestEnvironmentInfo"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RequestEnvironmentInfo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Request Environment Info"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RestartAppServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to restart the server for.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestartAppServer",
			"type": "options",
			"options": [
				{
					"name": "Restart App Server",
					"value": "RestartAppServer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestartAppServer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RestartAppServer",
			"type": "options",
			"options": [
				{
					"name": "Restart App Server",
					"value": "RestartAppServer"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RestartAppServer<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Restart App Server"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=RetrieveEnvironmentInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the data's environment.</p> <p>If no such environment is found, returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the data's environment.</p> <p> If no such environment is found, returns an <code>InvalidParameterValue</code> error. </p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Info Type",
			"name": "InfoType",
			"required": true,
			"description": "The type of information to retrieve.",
			"default": "tail",
			"type": "options",
			"options": [
				{
					"name": "Tail",
					"value": "tail"
				},
				{
					"name": "Bundle",
					"value": "bundle"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "InfoType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RetrieveEnvironmentInfo",
			"type": "options",
			"options": [
				{
					"name": "Retrieve Environment Info",
					"value": "RetrieveEnvironmentInfo"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RetrieveEnvironmentInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "RetrieveEnvironmentInfo",
			"type": "options",
			"options": [
				{
					"name": "Retrieve Environment Info",
					"value": "RetrieveEnvironmentInfo"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=RetrieveEnvironmentInfo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Retrieve Environment Info"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=SwapEnvironmentCNAMEs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Source Environment ID",
			"name": "SourceEnvironmentId",
			"description": "<p>The ID of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentId</code>, you must specify the <code>DestinationEnvironmentId</code>. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceEnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Source Environment Name",
			"name": "SourceEnvironmentName",
			"description": "<p>The name of the source environment.</p> <p> Condition: You must specify at least the <code>SourceEnvironmentID</code> or the <code>SourceEnvironmentName</code>. You may also specify both. If you specify the <code>SourceEnvironmentName</code>, you must specify the <code>DestinationEnvironmentName</code>. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceEnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Destination Environment ID",
			"name": "DestinationEnvironmentId",
			"description": "<p>The ID of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentId</code> with the <code>DestinationEnvironmentId</code>. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DestinationEnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Destination Environment Name",
			"name": "DestinationEnvironmentName",
			"description": "<p>The name of the destination environment.</p> <p> Condition: You must specify at least the <code>DestinationEnvironmentID</code> or the <code>DestinationEnvironmentName</code>. You may also specify both. You must specify the <code>SourceEnvironmentName</code> with the <code>DestinationEnvironmentName</code>. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "DestinationEnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SwapEnvironmentCNAMEs",
			"type": "options",
			"options": [
				{
					"name": "Swap Environment CNAM Es",
					"value": "SwapEnvironmentCNAMEs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SwapEnvironmentCNAMEs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "SwapEnvironmentCNAMEs",
			"type": "options",
			"options": [
				{
					"name": "Swap Environment CNAM Es",
					"value": "SwapEnvironmentCNAMEs"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=SwapEnvironmentCNAMEs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Swap Environment CNAM Es"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=TerminateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to terminate.</p> <p> Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Terminate Resources",
			"name": "TerminateResources",
			"description": "<p>Indicates whether the associated AWS resources should shut down when the environment is terminated:</p> <ul> <li> <p> <code>true</code>: The specified environment as well as the associated AWS resources, such as Auto Scaling group and LoadBalancer, are terminated.</p> </li> <li> <p> <code>false</code>: AWS Elastic Beanstalk resource management is removed from the environment, but the AWS resources continue to operate.</p> </li> </ul> <p> For more information, see the <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/ug/\"> AWS Elastic Beanstalk User Guide. </a> </p> <p> Default: <code>true</code> </p> <p> Valid Values: <code>true</code> | <code>false</code> </p>",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "TerminateResources",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Force Terminate",
			"name": "ForceTerminate",
			"description": "Terminates the target environment even if another environment in the same group is dependent on it.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ForceTerminate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TerminateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Terminate Environment",
					"value": "TerminateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TerminateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "TerminateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Terminate Environment",
					"value": "TerminateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=TerminateEnvironment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Terminate Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application to update. If no such application is found, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "<p>A new description for the application.</p> <p>Default: If not specified, AWS Elastic Beanstalk does not update the description.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplication",
			"type": "options",
			"options": [
				{
					"name": "Update Application",
					"value": "UpdateApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplication",
			"type": "options",
			"options": [
				{
					"name": "Update Application",
					"value": "UpdateApplication"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplication<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateApplicationResourceLifecycle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Resource Lifecycle Config",
			"name": "ResourceLifecycleConfig",
			"required": true,
			"description": "The lifecycle configuration.",
			"default": "{\n  \"VersionLifecycleConfig\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceLifecycleConfig",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplicationResourceLifecycle",
			"type": "options",
			"options": [
				{
					"name": "Update Application Resource Lifecycle",
					"value": "UpdateApplicationResourceLifecycle"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplicationResourceLifecycle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplicationResourceLifecycle",
			"type": "options",
			"options": [
				{
					"name": "Update Application Resource Lifecycle",
					"value": "UpdateApplicationResourceLifecycle"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplicationResourceLifecycle<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Resource Lifecycle"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "<p>The name of the application associated with this version.</p> <p> If no application is found with this name, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"required": true,
			"description": "<p>The name of the version to update.</p> <p>If no application version is found with this label, <code>UpdateApplication</code> returns an <code>InvalidParameterValue</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A new description for this version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Update Application Version",
					"value": "UpdateApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Update Application Version",
					"value": "UpdateApplicationVersion"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateApplicationVersion<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Application Version"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "<p>The name of the application associated with the configuration template to update.</p> <p> If no application is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"required": true,
			"description": "<p>The name of the configuration template to update.</p> <p> If no configuration template is found with this name, <code>UpdateConfigurationTemplate</code> returns an <code>InvalidParameterValue</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "A new description for the configuration.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"description": "A list of configuration option settings to update with the new specified option value.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Options To Remove",
			"name": "OptionsToRemove",
			"description": "<p>A list of configuration options to remove from the configuration set.</p> <p> Constraint: You can remove only <code>UserDefined</code> configuration options. </p>",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionsToRemove",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Update Configuration Template",
					"value": "UpdateConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateConfigurationTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateConfigurationTemplate",
			"type": "options",
			"options": [
				{
					"name": "Update Configuration Template",
					"value": "UpdateConfigurationTemplate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateConfigurationTemplate<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Configuration Template"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"description": "The name of the application with which the environment is associated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment ID",
			"name": "EnvironmentId",
			"description": "<p>The ID of the environment to update.</p> <p>If no environment with this ID exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error.</p> <p>Condition: You must specify either this or an EnvironmentName, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to update. If no environment with this name exists, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. </p> <p>Condition: You must specify either this or an EnvironmentId, or both. If you do not specify either, AWS Elastic Beanstalk returns <code>MissingRequiredParameter</code> error. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Group Name",
			"name": "GroupName",
			"description": "The name of the group to which the target environment belongs. Specify a group name only if the environment's name is specified in an environment manifest and not with the environment name or environment ID parameters. See <a href=\"https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html\">Environment Manifest (env.yaml)</a> for details.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "GroupName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"description": "If this parameter is specified, AWS Elastic Beanstalk updates the description of this environment.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "Description",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Tier",
			"name": "Tier",
			"description": "<p>This specifies the tier to use to update the environment.</p> <p>Condition: At this time, if you change the tier version, name, or type, AWS Elastic Beanstalk returns <code>InvalidParameterValue</code> error. </p>",
			"default": "{\n  \"Type\": {},\n  \"Version\": {}\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "Tier",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Version Label",
			"name": "VersionLabel",
			"description": "If this parameter is specified, AWS Elastic Beanstalk deploys the named application version to the environment. If no such application version is found, returns an <code>InvalidParameterValue</code> error. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "VersionLabel",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "If this parameter is specified, AWS Elastic Beanstalk deploys this configuration template to the environment. If no such configuration template is found, AWS Elastic Beanstalk returns an <code>InvalidParameterValue</code> error. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Solution Stack Name",
			"name": "SolutionStackName",
			"description": "This specifies the platform version that the environment will run after the environment is updated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SolutionStackName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Platform Arn",
			"name": "PlatformArn",
			"description": "The ARN of the platform, if used.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PlatformArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"description": "If specified, AWS Elastic Beanstalk updates the configuration set associated with the running environment and sets the specified configuration options to the requested value.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Options To Remove",
			"name": "OptionsToRemove",
			"description": "A list of custom user-defined configuration options to remove from the configuration set for this environment.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionsToRemove",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Update Environment",
					"value": "UpdateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateEnvironment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateEnvironment",
			"type": "options",
			"options": [
				{
					"name": "Update Environment",
					"value": "UpdateEnvironment"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateEnvironment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=UpdateTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"required": true,
			"description": "<p>The Amazon Resource Name (ARN) of the resouce to be updated.</p> <p>Must be the ARN of an Elastic Beanstalk resource.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ResourceArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Tags To Add",
			"name": "TagsToAdd",
			"description": "<p>A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TagsToAdd",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Tags To Remove",
			"name": "TagsToRemove",
			"description": "<p>A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored.</p> <p>Specify at least one of these parameters: <code>TagsToAdd</code>, <code>TagsToRemove</code>.</p>",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "TagsToRemove",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Update Tags For Resource",
					"value": "UpdateTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "UpdateTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Update Tags For Resource",
					"value": "UpdateTagsForResource"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=UpdateTagsForResource<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /#Action=ValidateConfigurationSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Application Name",
			"name": "ApplicationName",
			"required": true,
			"description": "The name of the application that the configuration template or environment belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ApplicationName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Template Name",
			"name": "TemplateName",
			"description": "<p>The name of the configuration template to validate the settings against.</p> <p>Condition: You cannot specify both this and an environment name.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "TemplateName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"description": "<p>The name of the environment to validate the settings against.</p> <p>Condition: You cannot specify both this and a configuration template name.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "EnvironmentName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Option Settings",
			"name": "OptionSettings",
			"required": true,
			"description": "A list of the options and desired values to evaluate.",
			"default": "[\n  {\n    \"Namespace\": {},\n    \"OptionName\": {},\n    \"Value\": {}\n  }\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "OptionSettings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ValidateConfigurationSettings",
			"type": "options",
			"options": [
				{
					"name": "Validate Configuration Settings",
					"value": "ValidateConfigurationSettings"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ValidateConfigurationSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "Action",
			"required": true,
			"default": "ValidateConfigurationSettings",
			"type": "options",
			"options": [
				{
					"name": "Validate Configuration Settings",
					"value": "ValidateConfigurationSettings"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Action",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "Version",
			"required": true,
			"default": "2010-12-01",
			"type": "options",
			"options": [
				{
					"name": "2010 12 01",
					"value": "2010-12-01"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#Action=ValidateConfigurationSettings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Configuration Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Validate Configuration Settings"
					]
				}
			}
		},
];
