import React from 'react'
import { Code } from '../../../utils/Helpers'

function SeventyNine() {
    return (
        <>
            <img
                className="max-h-175 w-full mx-auto rounded-lg"
                src="https://cdn.staropstech.com/starops/Blogs/S3_Bucket_Policies/S3_Bucket_Policies.jpg"
                alt="AWS S3 Bucket Policies Explained: Structure, Real Examples & Best Practices"
            />
            <p className='mt-2'>
                In our earlier posts, we covered IAM policies and the difference between IAM roles and users. Both are about controlling what an identity can do. But there is another side to access control: controlling who can reach a specific resource. For Amazon S3, that job belongs to the bucket policy.
            </p>
            <p className='mt-2'>
                S3 buckets hold everything from application logs to customer data, which is why a single misconfigured bucket policy can turn into a serious security incident. In this post, we'll break down how bucket policies work, walk through three real examples, and finish with best practices you can apply today.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>What Is an S3 Bucket Policy?</h1>
            <p className='mt-2'>
                An S3 bucket policy is a JSON document attached directly to a bucket that defines who can access it and what they can do. Because it is attached to the resource itself (and not to an identity), it is called a resource-based policy.
            </p>
            <p className='mt-2'>Bucket policies are commonly used to:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Grant access to users or roles in another AWS account</li>
                <li>Allow public read access for specific content, such as static website files</li>
                <li>Enforce security rules, such as requiring HTTPS</li>
                <li>Restrict access based on conditions, such as IP address or VPC endpoint</li>
            </ul>
            <p className='mt-2'>One limit to remember: a bucket policy can be at most 20 KB in size.</p>
            <br />

            <h1 className='text-2xl font-semibold'>IAM Policy vs Bucket Policy</h1>
            <p className='mt-2'>
                This is the question that confuses most beginners. Both are JSON policies and both can allow access to S3, but they work from opposite directions.
            </p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Feature</th>
                        <th className="border p-2 text-left">IAM Policy</th>
                        <th className="border p-2 text-left">S3 Bucket Policy</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">Type</td>
                        <td className="border p-2">Identity-based</td>
                        <td className="border p-2">Resource-based</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Attached to</td>
                        <td className="border p-2">A user, group, or role</td>
                        <td className="border p-2">An S3 bucket</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Answers the question</td>
                        <td className="border p-2">What can this identity do?</td>
                        <td className="border p-2">Who can access this bucket?</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Has a Principal element</td>
                        <td className="border p-2">No (the principal is the identity it is attached to)</td>
                        <td className="border p-2">Yes (required)</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Cross-account access</td>
                        <td className="border p-2">Needs a matching bucket policy on the other side</td>
                        <td className="border p-2">Can grant access directly to another account</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Best for</td>
                        <td className="border p-2">Managing what your own users and roles can do</td>
                        <td className="border p-2">Bucket-wide rules, cross-account access, enforcing security conditions</td>
                    </tr>
                </tbody>
            </table>
            <p className='mt-2'>
                Within the same AWS account, access is granted if either the IAM policy or the bucket policy allows it (and nothing explicitly denies it). For cross-account access, both sides must allow it: the bucket policy must permit the other account, and that account must also give its identity permission in its own IAM policy.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Anatomy of a Bucket Policy</h1>
            <p className='mt-2'>Every bucket policy is built from the same elements:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li><strong>Version</strong> — the policy language version. Always use "2012-10-17".</li>
                <li><strong>Statement</strong> — the list of individual rules in the policy.</li>
                <li><strong>Sid</strong> — an optional label that describes what the statement does.</li>
                <li><strong>Effect</strong> — either Allow or Deny.</li>
                <li><strong>Principal</strong> — who the rule applies to (an account, user, role, service, or everyone).</li>
                <li><strong>Action</strong> — what is allowed or denied, such as s3:GetObject or s3:PutObject.</li>
                <li><strong>Resource</strong> — the bucket and/or objects the rule applies to.</li>
                <li><strong>Condition</strong> — optional extra requirements, such as the request must use HTTPS.</li>
            </ul>
            <br />

            <h2 className='text-xl font-semibold'>The Resource ARN Mistake Everyone Makes</h2>
            <p className='mt-2'>
                S3 uses two different ARN formats, and mixing them up is the most common reason a bucket policy "doesn't work":
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li><strong>arn:aws:s3:::my-app-bucket</strong> — refers to the bucket itself. Use it for bucket-level actions such as s3:ListBucket.</li>
                <li><strong>arn:aws:s3:::my-app-bucket/*</strong> — refers to the objects inside the bucket. Use it for object-level actions such as s3:GetObject and s3:PutObject.</li>
            </ul>
            <p className='mt-2'>
                If a policy allows s3:GetObject but only lists the bucket ARN (without /*), it will silently do nothing.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Example 1: Public Read Access for Static Content</h1>
            <p className='mt-2'>
                Sometimes you genuinely need objects to be readable by anyone, for example images for a public website. This policy allows anyone to read objects (but not list or modify them):
            </p>
            <Code language='json' code={`{
 "Version": "2012-10-17",
 "Statement": [
   {
     "Sid": "PublicReadGetObject",
     "Effect": "Allow",
     "Principal": "*",
     "Action": "s3:GetObject",
     "Resource": "arn:aws:s3:::my-app-bucket/*  "
   }
 ]
}`} />
            <p className='mt-2'>
                <strong>Important</strong>: this only takes effect if S3 Block Public Access is turned off for the bucket, which we cover below. For most websites, a better pattern is to keep the bucket private and serve files through Amazon CloudFront.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Example 2: Enforce HTTPS Only</h1>
            <p className='mt-2'>
                This is one of the most useful policies you can add to any bucket. It denies every request that is not sent over an encrypted (HTTPS) connection:
            </p>
            <Code language='json' code={`{
 "Version": "2012-10-17",
 "Statement": [
   {
     "Sid": "DenyInsecureTransport",
     "Effect": "Deny",
     "Principal": "*",
     "Action": "s3:*",
     "Resource": [
       "arn:aws:s3:::my-app-bucket",
       "arn:aws:s3:::my-app-bucket/*"
     ],
     "Condition": {
       "Bool": { "aws:SecureTransport": "false" }
     }
   }
 ]
}`} />
            <p className='mt-2'>
                Notice this is an explicit Deny. As we saw in the policy evaluation rules in our first post, an explicit deny always wins, so no other policy can override it.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Example 3: Cross-Account Access</h1>
            <p className='mt-2'>
                Suppose another AWS account (ID 111122223333) needs to read files from your bucket. The bucket policy below grants that account list and read access:
            </p>
            <Code language='json' code={`{
 "Version": "2012-10-17",
 "Statement": [
   {
     "Sid": "AllowListBucket",
     "Effect": "Allow",
     "Principal": { "AWS": "arn:aws:iam::111122223333:root" },
     "Action": "s3:ListBucket",
     "Resource": "arn:aws:s3:::my-app-bucket"
   },
   {
     "Sid": "AllowReadObjects",
     "Effect": "Allow",
     "Principal": { "AWS": "arn:aws:iam::111122223333:root" },
     "Action": "s3:GetObject",
     "Resource": "arn:aws:s3:::my-app-bucket/*"
   }
 ]
}`} />
            <p className='mt-2'>
                Using the account root as the principal means the account is trusted, but its administrators still decide which of their own users and roles get to use that access through their IAM policies. Notice the two statements: ListBucket uses the bucket ARN, while GetObject uses the /* ARN, exactly as described earlier.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>S3 Block Public Access: Your Safety Net</h1>
            <p className='mt-2'>
                Block Public Access is a separate S3 setting that can override bucket policies and ACLs that would otherwise make data public. It can be applied at the account level or per bucket, and new buckets have it turned on by default.
            </p>
            <p className='mt-2'>
                In practice this means that even if someone writes a bucket policy with "Principal": "*" by mistake, Block Public Access can stop it from exposing your data. Keep it enabled at the account level and turn it off only for the few buckets that truly need to be public.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>How Access Is Evaluated</h1>
            <p className='mt-2'>
                When a request reaches S3, AWS combines all the relevant policies and applies the same logic we covered in the first post:
            </p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li><strong>Default deny</strong> — if nothing allows the request, it is denied.</li>
                <li><strong>Explicit allow</strong> — a matching Allow in an IAM policy or bucket policy grants access.</li>
                <li><strong>Explicit deny wins</strong> — a matching Deny anywhere overrides every Allow.</li>
                <li><strong>Block Public Access</strong> — can still block public access even when a policy allows it.</li>
            </ol>
            <br />

            <h1 className='text-2xl font-semibold'>Best Practices</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Keep S3 Block Public Access enabled at the account level.</li>
                <li>Follow least privilege: grant only the actions and the exact buckets or prefixes that are needed.</li>
                <li>Avoid "Principal": "*" unless you are deliberately serving public content, and never combine it with s3:* actions.</li>
                <li>Add a Deny statement to enforce HTTPS on every bucket.</li>
                <li>Use Condition keys to narrow access, for example by VPC endpoint, IP range, or organization ID.</li>
                <li>Give each statement a clear Sid so reviews and audits are easier.</li>
                <li>Prefer IAM roles for your own applications and use bucket policies mainly for cross-account access and bucket-wide rules.</li>
                <li>Use IAM Access Analyzer for S3 to find buckets that are public or shared with other accounts.</li>
                <li>Enable versioning and server access logging or CloudTrail data events on sensitive buckets.</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>Common Mistakes to Avoid</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Using the bucket ARN for object actions, or the /* ARN for bucket actions.</li>
                <li>Making a bucket public to "quickly fix" an access error instead of finding the missing permission.</li>
                <li>Writing a broad Deny that accidentally locks out your own administrators.</li>
                <li>Forgetting that cross-account access needs permission on both sides.</li>
                <li>Never testing policy changes before applying them to production buckets.</li>
            </ul>
            <br />

            <h1 className='text-2xl font-semibold'>Final Thoughts</h1>
            <p className='mt-2'>
                IAM policies decide what your identities can do, while bucket policies decide who can reach a bucket. Used together, with Block Public Access as a safety net, they give you precise control over one of the most widely used services in AWS.
            </p>
            <p className='mt-2'>
                A good habit before saving any bucket policy: ask who the principal is, which actions they really need, and whether the resource ARN matches those actions. Those three checks prevent most S3 access problems and most accidental data exposure.
            </p>
        </>
    )
}

export default SeventyNine