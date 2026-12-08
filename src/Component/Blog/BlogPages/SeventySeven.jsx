import React from 'react'
import { Code } from '../../../utils/Helpers'

function SeventySeven() {
    return (
        <>
            <img
                className="max-h-[700px] w-full mx-auto rounded-lg"
                src="https://cdn.staropstech.com/starops/Blogs/CyberArk_Safes/cyberark_safe.jpg"
                alt="Understanding Safes and Safe Permissions in CyberArk"
            />
            <p className='mt-2'>
                When I started exploring CyberArk PAM, one concept I kept coming across was Safes. I understood that CyberArk stores privileged accounts securely, but I wanted to know how these accounts are organized and how CyberArk decides which users can access them.
            </p>
            <p className='mt-2'>
                While working with PVWA, I noticed that accounts are not simply available to everyone who logs in. Access depends on the Safe in which an account is stored and the permissions assigned to users or groups.
            </p>
            <p className='mt-2'>
                In this blog, I'll explain what Safes are, why they are important, and how Safe permissions work. I'll also walk through a practical example to understand how an administrator can create a Safe and provide access to other users.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>1. What Is a Safe in CyberArk?</h1>
            <p className='mt-2'>
                A Safe is a secure logical container inside the CyberArk Digital Vault. It is used to store and organize privileged accounts, credentials, and other secured objects.
            </p>
            <p className='mt-2'>
                You can think of a Safe as a protected folder, but with additional security controls. Unlike a normal folder, a Safe allows administrators to decide who can view, manage, retrieve, or use the accounts stored inside it.
            </p>
            <p className='mt-2'>For example, an organization might create separate Safes for different types of accounts:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Windows_Safe - Windows Administrator accounts.</li>
                <li>Linux_Safe - Linux Root and SSH accounts.</li>
                <li>Database_Safe - Database administrator accounts.</li>
                <li>Network_Safe - Network device administrator accounts.</li>
            </ul>
            <p className='mt-2'>
                This makes account management more organized and helps prevent unauthorized access.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>2. Why Do We Need Safes?</h1>
            <p className='mt-2'>
                Imagine an organization has hundreds of privileged accounts belonging to different servers, databases, and network devices. If all these accounts were stored together without proper access restrictions, managing them securely would become difficult. This is where Safes help.
            </p>
            <p className='mt-2'>Some important reasons for using Safes are:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Organized account management - accounts can be grouped based on teams, environments, or systems.</li>
                <li>Access control - administrators can decide which users or groups can access specific accounts.</li>
                <li>Security - only authorized users can perform permitted operations.</li>
                <li>Separation of responsibilities - different teams can manage their own accounts without accessing everything.</li>
                <li>Auditing - Safe-related activities can be monitored through the available CyberArk audit and logging capabilities.</li>
            </ul>
            <p className='mt-2'>
                For example, a database administrator may need access to database credentials but should not automatically have access to Linux Root accounts. By placing accounts in separate Safes and assigning appropriate permissions, this access can be managed more effectively.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>3. Understanding Safe Permissions</h1>
            <p className='mt-2'>
                This is one of the most important parts of Safe management. Creating a Safe does not automatically give every CyberArk user access to the accounts stored inside it. An administrator must add users or groups as Safe members and assign the permissions they need. Safe permissions determine what a member is allowed to do inside a particular Safe.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>List Accounts</h2>
            <p className='mt-2'>
                This permission allows a user to view the list of accounts stored inside a Safe. For example, a user with List Accounts permission can see the accounts available in that Safe, subject to the other access controls. However, this permission alone does not allow the user to retrieve the account password.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Retrieve Accounts</h2>
            <p className='mt-2'>
                This permission allows a user to retrieve the password or credential of an account from the Vault, subject to the account's policies and any configured approval requirements. For example, an administrator who needs to copy a stored password may require this permission.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Use Accounts</h2>
            <p className='mt-2'>
                This permission allows a user to use an account through a supported connection workflow, such as launching a privileged session through PSM. The important difference is that using an account through a controlled session does not necessarily mean the user can view or retrieve its password.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Add Accounts</h2>
            <p className='mt-2'>
                This permission allows a user to add new accounts or objects to a Safe. For example, when onboarding a new Windows server administrator account, a user with the appropriate permission can add that account to the Safe.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Update Account Content</h2>
            <p className='mt-2'>
                This permission allows a user to update account content, such as the stored password, where permitted by the account configuration and management workflow. It is different from simply using an account.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Delete Accounts</h2>
            <p className='mt-2'>
                This permission allows a user to delete accounts or objects from a Safe. Because deleting an account can affect access and account management, it should be assigned carefully.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Manage Safe Members</h2>
            <p className='mt-2'>
                This permission allows an authorized user to manage the users and groups that have access to a Safe. For example, an administrator can add a new team member or modify an existing member's Safe permissions.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Manage Safe</h2>
            <p className='mt-2'>
                This permission provides administrative control over the Safe itself. It is generally assigned to users responsible for managing Safe settings and administration.
            </p>
            <p className='mt-2'>
                <strong>Important:  </strong> These permissions are not interchangeable. List Accounts does not automatically provide Retrieve Accounts, and Use Accounts does not necessarily provide access to the password itself. The exact operations available also depend on account configuration, platform settings, and other security policies.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>4. Understanding Safe Members</h1>
            <p className='mt-2'>
                A Safe member is a user or group that has been granted access to a particular Safe. When adding a member, an administrator assigns the permissions required for that user or group. For example:
            </p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">User / Group</th>
                        <th className="border p-2 text-left">Assigned Permissions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">Windows Admin Team</td>
                        <td className="border p-2">List Accounts, Use Accounts</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Security Administrator</td>
                        <td className="border p-2">List Accounts, Retrieve Accounts</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">PAM Administrator</td>
                        <td className="border p-2">Manage Safe, Manage Safe Members</td>
                    </tr>
                </tbody>
            </table>
            <p className='mt-2'>
                This is just an example. Actual permissions should be based on the responsibilities of each team.
            </p>
            <p className='mt-2'>
                Safe membership and account access are related, but they are not the same as having unrestricted access to every account. Other controls, such as account-level settings, platform policies, and approval workflows, may also apply.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>5. How to Create a Safe in PVWA</h1>
            <p className='mt-2'>
                Now that we understand what a Safe is and how permissions work, let's look at the basic process of creating one through PVWA. The exact menu names and layout can vary depending on the CyberArk version and your assigned permissions, but the general process is:
            </p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>Log in to the CyberArk PVWA interface using an authorized account.</li>
                <li>Navigate to the Safes management area.</li>
                <li>Select the option to create a new Safe.</li>
                <li>Enter a meaningful Safe name.</li>
                <li>Configure the available Safe settings according to your organization's requirements.</li>
                <li>Save the Safe.</li>
                <li>Open the newly created Safe and navigate to its members or permissions section.</li>
            </ol>
            <p className='mt-2'>
                For example, we can create a Safe named <code>Windows_Admin_Safe</code> to store Windows administrator accounts.
            </p>
            <p className='mt-2 font-semibold'>
                Note: only users with the appropriate administrative permissions can create or manage Safes.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>6. How to Add Users and Assign Safe Permissions</h1>
            <p className='mt-2'>
                After creating a Safe, the next step is to provide access to the users who need it. Let's continue with our <code>Windows_Admin_Safe</code> example. Suppose a Windows administration team needs to use privileged accounts stored in this Safe. The administrator can follow this general process:
            </p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>Open <code>Windows_Admin_Safe</code> in PVWA.</li>
                <li>Navigate to the Safe Members or permissions management section.</li>
                <li>Select the option to add a member.</li>
                <li>Search for the required user or group.</li>
                <li>Select the member.</li>
                <li>Assign the required Safe permissions.</li>
                <li>Save the changes.</li>
            </ol>
            <p className='mt-2'>
                For example, if the Windows team only needs to launch controlled sessions, the administrator may grant List Accounts and Use Accounts, provided those permissions are sufficient for the configured workflow. If another administrator needs to retrieve credentials, the required retrieval permission must be considered separately.
            </p>
            <p className='mt-2'>
                The main idea is to provide only the permissions needed to perform the assigned task.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>7. Practical Example: Managing Windows Administrator Accounts</h1>
            <p className='mt-2'>
                Let's understand the complete concept with a simple scenario. Imagine an organization has three teams: the Windows Administration Team, the Linux Administration Team, and the Database Administration Team. Each team manages different privileged accounts. Instead of storing every account in one Safe, the organization can create separate Safes:
            </p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Safe Name</th>
                        <th className="border p-2 text-left">Accounts Stored</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">Windows_Admin_Safe</td>
                        <td className="border p-2">Windows Administrator accounts</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Linux_Admin_Safe</td>
                        <td className="border p-2">Linux Root accounts</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Database_Admin_Safe</td>
                        <td className="border p-2">Database administrator accounts</td>
                    </tr>
                </tbody>
            </table>
            <p className='mt-2'>The administrator can then add the relevant team to each Safe and assign the permissions required for its work:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>The Windows team receives access to <code>Windows_Admin_Safe</code>.</li>
                <li>The Linux team receives access to <code>Linux_Admin_Safe</code>.</li>
                <li>The Database team receives access to <code>Database_Admin_Safe</code>.</li>
            </ul>
            <p className='mt-2'>
                This way, each team can work with its assigned privileged accounts without automatically receiving access to the other teams' credentials. This is one of the practical ways Safes help organizations maintain separation and control over privileged access.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>8. Common Safe Permission Issues</h1>
            <p className='mt-2'>
                While working with CyberArk, you may come across situations where a user can log in to PVWA but cannot perform a particular operation. Here are some common examples:
            </p>
            <ul className='ml-6 list-disc space-y-2'>
                <li>
                    User cannot see accounts inside a Safe - the user may not have List Accounts permission or may not have been added as a member of the Safe.
                </li>
                <li>
                    User can see an account but cannot retrieve its password - the user may have List Accounts but not Retrieve Accounts permission. Other account policies or approval requirements may also restrict retrieval.
                </li>
                <li>
                    User cannot launch a privileged session - the user may not have the required Use Accounts permission, or the PSM configuration, account settings, or connection workflow may need to be checked.
                </li>
                <li>
                    User cannot add a new account - the user may not have Add Accounts permission in the Safe.
                </li>
                <li>
                    User cannot add another user to the Safe - the user may not have Manage Safe Members permission.
                </li>
            </ul>
            <p className='mt-2'>
                When troubleshooting, first check whether the user is a member of the correct Safe and whether the required permissions have been assigned. After that, check account-level settings, platform configuration, and any relevant connection or approval policies.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>9. Best Practices for Managing Safes</h1>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Create separate Safes based on teams, environments, or account types where appropriate.</li>
                <li>Use meaningful and consistent Safe names.</li>
                <li>Assign permissions according to each user's responsibilities.</li>
                <li>Avoid giving administrative permissions to users who do not need them.</li>
                <li>Review Safe membership regularly.</li>
                <li>Remove access when a user changes responsibilities or leaves the organization.</li>
                <li>Follow the organization's access-control and approval policies.</li>
            </ul>
            <p className='mt-2'>
                The goal is not to give everyone access to everything. It is to make sure each user has the access required to do their job.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Final Thoughts</h1>
            <p className='mt-2'>
                After understanding Safes and their permissions, it becomes clear how CyberArk controls access to privileged accounts at an organized level. A Safe is not just a place where credentials are stored. It also helps administrators decide who can access those credentials and what actions they are allowed to perform.
            </p>
            <p className='mt-2'>
                The part I found especially important is the difference between List Accounts, Retrieve Accounts, and Use Accounts. These permissions may sound similar at first, but they serve different purposes.
            </p>
            <p className='mt-2'>
                If you're learning CyberArk, practice Safe creation, adding members, and assigning different permissions in PVWA. Trying these operations yourself makes it much easier to understand how access control works in a real environment.
            </p>
            <p className='mt-2'>
                In the next blog, I'll move one step further and explain Account Onboarding in CyberArk, including how privileged accounts are added to a Safe and prepared for password management.
            </p>
        </>
    )
}

export default SeventySeven