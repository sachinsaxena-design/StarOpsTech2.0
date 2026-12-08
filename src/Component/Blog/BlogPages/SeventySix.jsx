import React from 'react'
import { Code } from '../../../utils/Helpers'

function SeventySix() {
    return (
        <>
            <img
                className="max-h-[800px] w-full mx-auto rounded-lg"
                src="https://cdn.staropstech.com/starops/Blogs/CyberArk_PAM/cyberark.jpg"
                alt="Understanding CyberArk PAM: From Frontend to Backend Components"
            />
            <p className='mt-2'>
                When I started exploring CyberArk, I wanted to understand how organizations manage privileged accounts and how different components work together to secure their IT infrastructure.
            </p>
            <p className='mt-2'>
                Coming from a web development background, I usually understand an application by looking at its frontend first, then exploring what happens behind the scenes. I decided to approach CyberArk the same way: start with the interface administrators and users interact with, see how they access privileged accounts, and then explore the services working in the background.
            </p>
            <p className='mt-2'>
                In this blog, I'll explain CyberArk Privileged Access Management (PAM) from a beginner's perspective, starting with its web interface and gradually moving toward its core components, account management, and overall workflow.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>What Is CyberArk PAM?</h1>
            <p className='mt-2'>
                PAM stands for Privileged Access Management. It is a security solution used to manage and protect accounts that have elevated permissions within an organization's IT environment.
            </p>
            <p className='mt-2'>For example, an organization may have different types of privileged accounts:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Windows Administrator accounts</li>
                <li>Linux Root accounts</li>
                <li>Database Administrator accounts</li>
                <li>Network Device Administrator accounts</li>
                <li>Application and Service accounts</li>
            </ul>
            <p className='mt-2'>
                These accounts have more permissions than regular employee accounts. They can modify configurations, manage systems, install applications, and access sensitive information. If someone gets unauthorized access to them, it can create serious security risks.
            </p>
            <p className='mt-2'>
                CyberArk helps organizations control these accounts by securely storing passwords, managing access, automating password changes, and monitoring privileged sessions.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>1. PVWA – The Frontend of CyberArk</h1>
            <p className='mt-2'>
                When I open CyberArk through a browser, the first component I interact with is PVWA (Password Vault Web Access). It is the web-based interface that allows administrators and authorized users to interact with CyberArk. Think of it as the frontend of the CyberArk environment.
            </p>
            <p className='mt-2'>Depending on my assigned permissions, I can perform operations such as:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>View available Safes and privileged accounts</li>
                <li>Add or onboard accounts</li>
                <li>Manage Safe members and permissions</li>
                <li>Request access to accounts</li>
                <li>Launch privileged sessions</li>
                <li>View account management information</li>
                <li>Manage platforms and policies when authorized</li>
            </ul>
            <p className='mt-2'>
                Suppose an organization has a Windows server and I need to access its administrator account. Instead of asking someone for the password, I can log in to PVWA, locate the account, and use the available access options if I have the required permissions. This is one of the main reasons organizations use CyberArk: users can work with privileged accounts without unnecessarily sharing passwords.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Understanding the PVWA Dashboard</h2>
            <p className='mt-2'>After logging in, some important areas of the interface include:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Accounts — view and manage the privileged accounts you are authorized to access.</li>
                <li>Safes — access the Safes available to your user account.</li>
                <li>Platform Management — authorized administrators can manage platforms that define how different accounts are managed.</li>
                <li>Policies and Configuration — depending on the environment and permissions, administrators can configure different CyberArk settings.</li>
            </ul>
            <p className='mt-2'>
                The exact interface may look different depending on the CyberArk version and the permissions assigned to the user. One important thing to remember: logging into PVWA doesn't automatically give you access to every account. Your access depends on the permissions assigned to your user account.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>2. Understanding Safes</h1>
            <p className='mt-2'>
                A Safe is a logical container inside CyberArk's Digital Vault used to store and organize accounts and other objects securely. You can compare a Safe with a folder that contains privileged accounts, but it also has its own security and permission settings.
            </p>
            <p className='mt-2'>For example, an organization might organize its accounts like this:</p>
            <Code language='text' code={`CyberArk
   |
   |-- Windows_Safe
   |      |
   |      |-- Administrator Account
   |      |-- Server Admin Account
   |
   |-- Linux_Safe
   |      |
   |      |-- Root Account
   |      |-- SSH Account
   |
   |-- Database_Safe
          |
          |-- SQL Admin Account
          |-- DB Service Account`} />
            <p className='mt-2'>
                This structure makes it easier to organize accounts based on their purpose or the teams responsible for managing them.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Safe Permissions</h2>
            <p className='mt-2'>
                Creating a Safe is not enough. You also need to decide who can access it and what operations they are allowed to perform. Some commonly used permissions are:
            </p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Permission</th>
                        <th className="border p-2 text-left">Purpose</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">List Accounts</td>
                        <td className="border p-2">View accounts in the Safe</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Retrieve Accounts</td>
                        <td className="border p-2">Retrieve account passwords when permitted</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Use Accounts</td>
                        <td className="border p-2">Use accounts through supported access workflows</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Add Accounts</td>
                        <td className="border p-2">Add accounts to the Safe</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Update Account Content</td>
                        <td className="border p-2">Update stored account information</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Delete Accounts</td>
                        <td className="border p-2">Delete accounts</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Manage Safe Members</td>
                        <td className="border p-2">Add or remove Safe members</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Manage Safe</td>
                        <td className="border p-2">Manage Safe settings and permissions</td>
                    </tr>
                </tbody>
            </table>
            <p className='mt-2'>
                For example, you might give a support team permission to use a particular account without allowing them to manage Safe members. Different teams can receive different levels of access based on their responsibilities.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>3. Digital Vault – The Backend Storage</h1>
            <p className='mt-2'>
                Now that we understand the frontend and Safes, the next question is: where are all these privileged accounts and passwords actually stored? This is where the Digital Vault comes in.
            </p>
            <p className='mt-2'>
                The Digital Vault is the central secure storage component of CyberArk PAM. It stores privileged account credentials and other protected information inside Safes. When an authorized user accesses an account through CyberArk, the system retrieves the required information according to the configured permissions and workflow. The Vault is responsible for protecting this sensitive information and controlling access to it.
            </p>
            <p className='mt-2'>
                In simple terms: PVWA is the interface you interact with, while the Digital Vault securely stores the privileged information behind it.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>4. CPM – Central Policy Manager</h1>
            <p className='mt-2'>
                After understanding where passwords are stored, the next question is how CyberArk manages and changes them automatically. This is where CPM (Central Policy Manager) comes in.
            </p>
            <p className='mt-2'>
                Imagine an organization with hundreds of privileged accounts across Windows and Linux servers. Changing every password manually would take a lot of time and effort. CPM automates this process according to the configured platform and password policies. Its important functions include:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Password verification</li>
                <li>Password changes</li>
                <li>Password reconciliation</li>
                <li>Managing password policies</li>
            </ul>
            <br />

            <h2 className='text-xl font-semibold'>Password Verification</h2>
            <p className='mt-2'>
                Verification checks whether the password stored in the Vault matches the password currently configured on the target system.
            </p>
            <Code language='text' code={`Password in Vault:  Password123
Password on Server: Password123`} />
            <p className='mt-2'>
                If both passwords match, verification is successful. If they are different, CyberArk can report a verification failure.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Password Change</h2>
            <p className='mt-2'>
                CPM can automatically change a privileged account's password according to its configured policy. For example, if an account is configured for periodic password rotation, CPM performs the change when it becomes due.
            </p>
            <br />

            <h2 className='text-xl font-semibold'>Password Reconciliation</h2>
            <p className='mt-2'>
                Sometimes an administrator may manually change a password directly on the target server. In that situation, the password stored in the Vault no longer matches the target system. A configured reconciliation account can help CPM reset the managed account's password on the target system and bring the account back into sync.
            </p>
            <Code language='text' code={`Password Out of Sync
        |
        v
CPM Starts Reconciliation
        |
        v
Uses Reconciliation Account
        |
        v
Resets Managed Account Password
        |
        v
Updates Password in Vault`} />
            <p className='mt-2'>
                In simple terms: CPM manages privileged passwords, verifies them, and changes them according to configured policies.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>5. PSM – Privileged Session Manager</h1>
            <p className='mt-2'>
                Suppose I have access to a Windows server and need to perform some administrative tasks. I don't necessarily need to know the actual administrator password to connect. CyberArk can provide a controlled connection through PSM (Privileged Session Manager), which acts as an intermediary between the user and the target system.
            </p>
            <Code language='text' code={`User
 |
 v
PVWA
 |
 v
Digital Vault
 |
 v
PSM
 |
 v
Windows Server`} />
            <p className='mt-2'>
                The user launches an authorized session through PVWA. PSM establishes the connection to the target system using the configured privileged account, so the user can perform the required tasks without directly handling the stored password.
            </p>
            <p className='mt-2'>Some important PSM capabilities include:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Controlling privileged sessions</li>
                <li>Isolating sessions from user workstations</li>
                <li>Recording supported sessions</li>
                <li>Monitoring privileged activities</li>
                <li>Helping administrators review session activity</li>
            </ul>
            <p className='mt-2'>
                For example, if an administrator makes changes to a production server, an authorized security team member can review the session recording later. This gives organizations better visibility over privileged activities.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>6. PSMP – Privileged Session Manager for SSH</h1>
            <p className='mt-2'>
                While PSM is commonly used for supported connections such as RDP, organizations also need controlled access to Linux and Unix systems. This is where PSMP (Privileged Session Manager for SSH) is used.
            </p>
            <p className='mt-2'>
                Instead of connecting directly to the target server using manually shared credentials, you use the configured PSMP workflow, which provides controlled SSH-based access to Unix and Linux systems.
            </p>
            <Code language='text' code={`User
 |
 v
SSH Client
 |
 v
PSMP
 |
 v
Digital Vault
 |
 v
Linux Server`} />
            <p className='mt-2'>The exact connection process depends on the environment's configuration. The main differences between PSM and PSMP are:</p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">PSM</th>
                        <th className="border p-2 text-left">PSMP</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2">Privileged Session Manager</td>
                        <td className="border p-2">Privileged Session Manager for SSH</td>
                    </tr>
                    <tr>
                        <td className="border p-2">Supports configured session types such as RDP</td>
                        <td className="border p-2">Provides SSH-based access</td>
                    </tr>
                    <tr>
                        <td className="border p-2">Commonly used for Windows administration</td>
                        <td className="border p-2">Commonly used for Linux and Unix administration</td>
                    </tr>
                </tbody>
            </table>
            <br />

            <h1 className='text-2xl font-semibold'>7. Understanding Platforms in CyberArk</h1>
            <p className='mt-2'>
                A Platform defines how CyberArk manages a particular type of privileged account. Different operating systems and account types need different password management instructions, for example:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Windows Server accounts</li>
                <li>Unix and Linux accounts</li>
                <li>Database accounts</li>
                <li>Network device accounts</li>
            </ul>
            <p className='mt-2'>
                A platform contains configuration settings for password management, verification, change operations, and other account-specific behaviors. When you onboard a Windows administrator account, you select the appropriate Windows platform, which tells CPM how to communicate with the target system and manage the account's password.
            </p>
            <p className='mt-2'>
                Selecting the correct platform is important, because incorrect configuration can cause password verification or rotation failures.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>8. Account Onboarding in CyberArk</h1>
            <p className='mt-2'>
                Account onboarding is the process of bringing an existing privileged account under CyberArk's control. For example, an organization may have a Windows server whose administrator account is managed manually, and it wants to control its password and access centrally. A typical onboarding process includes:
            </p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>Identify the privileged account.</li>
                <li>Create or select the appropriate Safe.</li>
                <li>Select the correct platform.</li>
                <li>Enter account details such as address, username, and password.</li>
                <li>Configure account management settings.</li>
                <li>Add the account to the Vault.</li>
                <li>Perform verification to confirm that the stored credentials work correctly.</li>
            </ol>
            <p className='mt-2'>
                Once the account is onboarded successfully, CyberArk can manage it according to the configured policies. Note that onboarding doesn't automatically give every user access to the account: Safe permissions and account-level settings still determine who can use it.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>9. How All CyberArk Components Work Together</h1>
            <p className='mt-2'>
                Now that we've covered PVWA, Safes, the Digital Vault, CPM, PSM, and PSMP individually, let's see the complete process with a practical example: an administrator needs to connect to a Windows server.
            </p>
            <Code language='text' code={`       Administrator
              |
              v
             PVWA
              |
              v
       Check Permissions
              |
              v
        Digital Vault
              |
              v
             PSM
              |
              v
        Windows Server`} />
            <p className='mt-2'>Here's what happens:</p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>The administrator logs into PVWA.</li>
                <li>The administrator finds an account available in an authorized Safe.</li>
                <li>CyberArk checks whether the user has the required permissions.</li>
                <li>The user launches a supported session.</li>
                <li>The required credentials are retrieved securely from the Vault.</li>
                <li>PSM establishes a connection to the target server.</li>
                <li>The administrator performs the required work.</li>
                <li>The session can be recorded according to the configured policies.</li>
                <li>CPM manages password verification and rotation separately, according to the account's configuration.</li>
            </ol>
            <br />

            <h1 className='text-2xl font-semibold'>10. Common Challenges While Working With CyberArk</h1>
            <p className='mt-2'>
                Understanding the components is only one part of the process. Knowing how to identify common issues is equally important.
            </p>
            <ul className='ml-6 list-disc space-y-2'>
                <li>
                    Password verification failure — happens when the password stored in the Vault doesn't match the password on the target system. Check the account credentials, platform configuration, target connectivity, and CPM logs.
                </li>
                <li>
                    Password rotation failure — CPM may fail to change a password because of incorrect credentials, account restrictions, password policy conflicts, or connectivity problems. Review the platform and CPM logs.
                </li>
                <li>
                    PSM connection failure — a user may be unable to connect to a target through PSM because of incorrect connection settings, network restrictions, an unavailable target, or PSM configuration problems.
                </li>
                <li>
                    Permission issues — a user can log into PVWA but cannot view or access a particular account. Check Safe membership and the permissions assigned to the user.
                </li>
                <li>
                    Reconciliation failure — may occur if the reconciliation account has incorrect credentials, insufficient permissions, or cannot communicate with the target system.
                </li>
            </ul>
            <p className='mt-2'>
                Understanding these issues makes CyberArk troubleshooting much more systematic.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Final Thoughts</h1>
            <p className='mt-2'>
                As I explored CyberArk PAM, I realized that managing privileged accounts involves much more than simply storing passwords. Each component has its own responsibility, and together they help organizations secure access to critical systems.
            </p>
            <p className="mt-2">
                I started by understanding PVWA because it is the first interface administrators and users interact with. From there, I explored how Safes organize accounts, how the Digital Vault protects credentials, how CPM handles password verification and rotation, and how PSM and PSMP provide controlled access to target systems.
            </p>
            <p className="mt-2">
                Understanding these components step by step helped me connect the overall workflow instead of learning each term separately.
            </p>
            <p className="mt-">
                For anyone starting with CyberArk, I would suggest following the same approach: first understand how users interact with the platform, then explore how accounts are stored, managed, and accessed behind the scenes. Once these basics are clear, understanding more advanced PAM concepts becomes much easier.
            </p>
        </>
    )
}

export default SeventySix