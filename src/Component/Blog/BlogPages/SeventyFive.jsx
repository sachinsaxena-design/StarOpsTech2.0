import React from 'react'
import { Code } from '../../../utils/Helpers'

function SeventyFive() {
    return (
        <>
           <img
                className="max-h-[700px] w-full mx-auto rounded-lg"
                src="https://cdn.staropstech.com/starops/Blogs/IAM_Roles_vs_IAM_Users/AWS_IAM_Role.jpg"
                alt="AWS IAM Roles vs IAM Users: Key Differences, Examples & Best Practices"
            />
            <p className='mt-2'>
                In our last post, we covered IAM policies, the rulebook that decides who can do what in AWS. But a rulebook is only useful once you know who it applies to. That brings us to the next big question every AWS engineer faces: should this identity be an IAM user or an IAM role?
            </p>
            <p className='mt-2'>
                Picking the wrong one is one of the most common causes of leaked credentials and over-privileged access. In this post, we'll break down both identities, compare them side by side, walk through a real example, and finish with best practices you can apply today.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>What Is an IAM User?</h1>
            <p className='mt-2'>
                An IAM user is an identity created inside your AWS account to represent a specific person or application. Each user has its own name and its own long-term credentials, such as a console password and/or access keys.
            </p>
            <p className='mt-2'>
                Policies are attached to the user (directly or through a group), and whatever those policies allow is what that user can do.
            </p>
            <p className='mt-2'>
                The catch: long-term credentials don't expire on their own. If an access key is leaked, committed to GitHub, or left on an old laptop, it keeps working until someone notices and deletes it.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>What Is an IAM Role?</h1>
            <p className='mt-2'>
                An IAM role is an identity with permissions, but without a password or permanent access keys. Instead, anyone or anything that needs access assumes the role and receives temporary security credentials from AWS Security Token Service (STS). When the session ends, the credentials expire.
            </p>
            <p className='mt-2'>A role can be assumed by:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>AWS services (EC2, Lambda, ECS, and more)</li>
                <li>IAM users or roles in the same account</li>
                <li>Identities from another AWS account</li>
                <li>External users signed in through a federated identity provider (SSO)</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>IAM User vs IAM Role</h1>
            <table className="table-auto w-full border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Feature</th>
                        <th className="border p-2 text-left">IAM User</th>
                        <th className="border p-2 text-left">IAM Role</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">Identity</td>
                        <td className="border p-2">A specific user or application identity</td>
                        <td className="border p-2">A set of permissions assumed by a trusted identity</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Credentials</td>
                        <td className="border p-2">Password and/or long-term access keys</td>
                        <td className="border p-2">Temporary credentials via AWS STS</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Expiration</td>
                        <td className="border p-2">Password and access keys remain valid until changed, expired by policy, or revoked</td>
                        <td className="border p-2">Temporary session credentials expire</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Sharing</td>
                        <td className="border p-2">Not intended to be shared between people</td>
                        <td className="border p-2">Can be assumed by multiple authorized identities</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Trust policy</td>
                        <td className="border p-2">Not required for a normal IAM user</td>
                        <td className="border p-2">Defines who can assume the role</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Permissions</td>
                        <td className="border p-2">Attached policies determine allowed actions</td>
                        <td className="border p-2">Attached policies determine allowed actions</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Common use case</td>
                        <td className="border p-2">Human access or legacy applications</td>
                        <td className="border p-2">EC2, Lambda, cross-account access, and federated users</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Security</td>
                        <td className="border p-2">Long-term keys need careful protection and rotation</td>
                        <td className="border p-2">Temporary credentials reduce long-term credential exposure</td>
                    </tr>
                </tbody>
            </table>
            <br />

            <h1 className='text-2xl font-semibold'>How an IAM Role Actually Works</h1>
            <p className='mt-2'>Every role has two pieces, and understanding both is the key to using roles correctly:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Trust policy — defines who is allowed to assume the role.</li>
                <li>Permissions policy — defines what the role can do once it has been assumed.</li>
            </ul>
            <p className='mt-2'>The flow looks like this:</p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>Request — an identity (for example, an EC2 instance) asks to assume the role.</li>
                <li>Trust check — AWS checks the role's trust policy to confirm that identity is allowed.</li>
                <li>Temporary credentials — STS issues short-lived credentials for the session.</li>
                <li>Access — the identity uses those credentials, limited by the role's permissions policy.</li>
                <li>Expiry — when the session ends, the credentials stop working.</li>
            </ol>
            <br />

            <h1 className='text-2xl font-semibold'>Example: Letting an EC2 Instance Read From S3</h1>
            <p className='mt-2'>
                Imagine an application running on an EC2 instance needs to read and upload files in an S3 bucket called my-app-bucket. The tempting but risky approach is to create an IAM user, generate access keys, and store them on the server. A role removes that risk entirely.
            </p>
            <br />
            <p className='text-lg font-semibold'>Step 1: Trust policy (who can assume the role)</p>
            <Code language='json' code={`{
 "Version": "2012-10-17",
 "Statement": [
   {
     "Effect": "Allow",
     "Principal": { "Service": "ec2.amazonaws.com" },
     "Action": "sts:AssumeRole"
   }
 ]
}`} />
            <br />
            <p className='text-lg font-semibold'>Step 2: Permissions policy (what the role can do)</p>
            <Code language='json' code={`{
 "Version": "2012-10-17",
 "Statement": [
   {
     "Effect": "Allow",
     "Action": [
       "s3:GetObject",
       "s3:PutObject"
     ],
     "Resource": "arn:aws:s3:::my-app-bucket/*"
   }
 ]
}`} />
            <br />
            <p className='text-lg font-semibold'>Step 3: Attach the role to the instance</p>
            <p className='mt-2'>
                EC2 uses an instance profile, which is a container that passes the role to the instance. When you create the role in the console for EC2, AWS creates the instance profile for you. Once attached, the application can call S3 without any access keys in code or config files, and AWS rotates the temporary credentials automatically.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Common Types of IAM Roles</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Service roles — roles that an AWS service assumes to act on your behalf, such as a Lambda execution role.</li>
                <li>Cross-account roles — let identities in one AWS account access resources in another without sharing credentials.</li>
                <li>Federated roles — give people from a corporate directory or SSO provider access to AWS without creating an IAM user for each of them.</li>
                <li>Service-linked roles — predefined by an AWS service and linked directly to it. You can view them, but the service controls their permissions.</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>When to Use What</h1>
            <p className='mt-2'>Use an IAM role when:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>An AWS service (EC2, Lambda, ECS) needs to call other AWS services</li>
                <li>You need access across AWS accounts</li>
                <li>Your team signs in through SSO or an external identity provider</li>
                <li>A workload runs outside AWS and can use temporary credentials</li>
            </ul>
            <p className='mt-2'>Use an IAM user only when:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>A tool or system genuinely cannot use roles or temporary credentials</li>
                <li>You need a small number of break-glass or legacy identities, and you protect them with MFA and key rotation</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>Best Practices</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Prefer roles and temporary credentials over long-term access keys wherever possible.</li>
                <li>Follow least privilege: grant only the permissions the identity actually needs.</li>
                <li>Enable MFA for every IAM user and for the root account.</li>
                <li>Never use the root account for daily work.</li>
                <li>Rotate access keys regularly and delete any that are unused.</li>
                <li>Never hard-code access keys in source code or commit them to a repository.</li>
                <li>Keep trust policies narrow: name exactly who may assume the role.</li>
                <li>Review IAM access regularly and remove identities and permissions that are no longer needed.</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>Common Mistakes to Avoid</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Storing access keys on EC2 instances instead of attaching a role.</li>
                <li>Attaching AdministratorAccess to a role "just to make it work."</li>
                <li>Writing an overly broad trust policy that lets any principal assume the role.</li>
                <li>Creating shared IAM users that several people log in with.</li>
                <li>Leaving old users and unused access keys active after people leave a team.</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>Final Thoughts</h1>
            <p className='mt-2'>
                IAM users and IAM roles solve different problems. Users represent a specific identity with long-term credentials, while roles hand out temporary access to whoever needs it, exactly when they need it. For almost every modern workload, roles are the safer default, because there are no permanent keys to leak, rotate, or forget.
            </p>
            <p className='mt-2'>
                A good rule to remember: if you are about to create an access key, stop and ask whether a role can do the job instead. Combined with well-scoped policies from our previous post, roles are one of the simplest ways to move your AWS environment closer to least privilege.
            </p>
        </>
    )
}

export default SeventyFive