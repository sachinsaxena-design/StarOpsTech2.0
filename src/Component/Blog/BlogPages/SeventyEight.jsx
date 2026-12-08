import React from 'react'

function SeventyEight() {
    return (
        <>
            <img
                className="max-h-[700px] w-full mx-auto rounded-lg"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/poster.png"
                alt="Top 10 Free Developer Tools You Can Self-Host on Your Home Lab"
            />
            <p className='mt-2'>
                When I first started exploring the world of home labs, my main intention was pretty simple: find a use for my old HP EliteDesk and learn something new along the way. But the more I explored, the more I realised that a home server could be much more than just a machine sitting in a corner running Linux. It could actually become my own development environment.
            </p>
            <p className='mt-2'>
                Think about it. We use so many services every day while developing software: GitHub for managing code, cloud databases for storing data, CI/CD platforms for automating builds, and monitoring tools for keeping an eye on applications. Most of these services either come with subscription plans, usage limits, or restrictions on their free tiers.
            </p>
            <p className='mt-2'>
                But what if I could run some of these services myself? That's where self-hosting comes into the picture. Instead of depending entirely on third-party platforms, I can install applications on my home server and access them whenever I need them. I get more control over my data, an environment to experiment with, and most importantly, a chance to understand how these services actually work behind the scenes.
            </p>
            <p className='mt-2'>
                Here are 10 free tools that I think every developer experimenting with a home lab should know about.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>1. Forgejo – Your Own GitHub</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Forgejo.png"
                alt="Forgejo self-hosted Git service"
            />
            <p className='mt-2'>
                If there is one service that almost every developer uses, it's GitHub. Whether it's storing source code, managing repositories, reviewing changes, or collaborating with other developers, GitHub has become an essential part of our workflow. But what if you could have your own GitHub-like platform running on your home server?
            </p>
            <p className='mt-2'>
                That's exactly what Forgejo offers. It is a lightweight, self-hosted Git service that allows you to create repositories, manage issues, review pull requests, and maintain project documentation. You can create private repositories for personal projects and access them from anywhere on your local network.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>You are no longer dependent on an external service to store your personal projects. You can:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Create private Git repositories.</li>
                <li>Maintain your own source code.</li>
                <li>Track issues and project progress.</li>
                <li>Manage pull requests.</li>
                <li>Experiment with Git workflows.</li>
            </ul>
            <p className='mt-2'>
                For someone learning DevOps, it's also a great opportunity to understand how Git hosting platforms work. And the best part? Forgejo is lightweight enough to run comfortably on modest hardware.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://forgejo.org/' target='_blank' rel='noopener noreferrer'>https://forgejo.org/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>2. Woodpecker CI – Your Own CI/CD Pipeline</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Woodpecker.png"
                alt="Woodpecker CI self-hosted CI/CD platform"
            />
            <p className='mt-2'>
                Writing code is one thing, but building, testing, and deploying it automatically is a completely different experience. Most developers are familiar with GitHub Actions, GitLab CI, or other CI/CD platforms that automate repetitive tasks whenever we push new code to a repository.
            </p>
            <p className='mt-2'>
                Woodpecker CI is a free and open-source CI/CD platform that you can host on your own server. It works with Git hosting platforms and uses containers to execute the different steps in your pipeline.
            </p>
            <p className='mt-2'>
                For example, imagine you have a small web application hosted on your Forgejo server. Whenever you push new code, Woodpecker can automatically:
            </p>
            <ol className='ml-6 list-decimal space-y-1'>
                <li>Detect the new commit.</li>
                <li>Download your source code.</li>
                <li>Install project dependencies.</li>
                <li>Run automated tests.</li>
                <li>Build your application.</li>
                <li>Deploy it to your home server.</li>
            </ol>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                You can build an entire CI/CD workflow without paying for a cloud-based build service. You also get to experiment with Docker containers, build pipelines, environment variables, and automated deployments. For a developer who wants to understand DevOps beyond simply writing code, this is a great tool to explore.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://woodpecker-ci.org/' target='_blank' rel='noopener noreferrer'>https://woodpecker-ci.org/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>3. Jenkins – Build Your Own Automation Server</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Jenkins.png"
                alt="Jenkins automation server"
            />
            <p className='mt-2'>
                If you have worked around software development or DevOps, chances are you have heard the name Jenkins. It is an open-source automation server that helps automate software builds, testing, and deployment. You can create pipelines that define exactly what should happen when new code is committed or when a particular task is triggered.
            </p>
            <p className='mt-2'>
                For example, you could configure Jenkins to pull code from Forgejo, build a Java application, run its test cases, and deploy the final application.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>Jenkins gives you an opportunity to experiment with real-world automation workflows. You can:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Create pipeline scripts.</li>
                <li>Integrate Git repositories.</li>
                <li>Run automated tests.</li>
                <li>Build Docker images.</li>
                <li>Automate application deployments.</li>
                <li>Experiment with plugins.</li>
            </ul>
            <p className='mt-2'>
                You don't need enterprise infrastructure to learn Jenkins. Your old mini PC can become a small automation server. Woodpecker CI and Jenkins serve a similar purpose, so you don't necessarily need both. Start with Woodpecker for a lightweight setup and explore Jenkins when you want to understand more complex automation workflows.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://www.jenkins.io/' target='_blank' rel='noopener noreferrer'>https://www.jenkins.io/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>4. code-server – VS Code in Your Browser</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Code-server.png"
                alt="code-server VS Code in the browser"
            />
            <p className='mt-2'>
                Most of us are used to opening Visual Studio Code on our laptops or desktops, installing extensions, and configuring our development environment. But what if VS Code could run on your home server instead?
            </p>
            <p className='mt-2'>
                code-server allows you to run a VS Code-like development environment on a remote machine and access it through a web browser. You can leave your home server running, open your browser from another computer, edit files, use the terminal, and work on your projects without installing your entire development setup again.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Your development environment stays on one machine.</li>
                <li>You can access your projects from multiple devices.</li>
                <li>You don't need to install development tools on every computer.</li>
                <li>Compilation and other intensive tasks can run on your server.</li>
                <li>Your project files remain on your own hardware.</li>
            </ul>
            <p className='mt-2'>
                For example, if you want to experiment with Python, Node.js, or a Java project, you can configure the environment once on your home server and access it whenever you need it. It almost feels like having your own private cloud-based development workstation.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://coder.com/docs/code-server' target='_blank' rel='noopener noreferrer'>https://coder.com/docs/code-server</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>5. PostgreSQL – Your Own Database Server</h1>
            <p className='mt-2'>
                Almost every application needs a database. Whether you are building a simple CRUD application, a backend API, or a more complex web application, you will eventually need somewhere to store your data. Usually, developers either install a database locally or use a managed database service. But why not run your own database server?
            </p>
            <p className='mt-2'>
                PostgreSQL is one of the most popular open-source relational database management systems available today. It supports SQL, transactions, complex queries, indexing, and many advanced database features. You can install it on your home server and connect to it from applications running on your laptop or other devices.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                Instead of creating a separate database for every experiment on your local machine, you can maintain a central database server. For example, you can:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Build a Node.js application and connect it to PostgreSQL.</li>
                <li>Experiment with Spring Boot and database connectivity.</li>
                <li>Practise database administration.</li>
                <li>Create multiple databases for different projects.</li>
                <li>Learn about backups, users, permissions, and performance tuning.</li>
            </ul>
            <p className='mt-2'>
                You also get to understand how applications communicate with a database over a network. And unlike a managed database service, you have complete control over where your data is stored.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://www.postgresql.org/' target='_blank' rel='noopener noreferrer'>https://www.postgresql.org/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>6. Redis – Your Own Caching Server</h1>
            <p className='mt-2'>
                If PostgreSQL helps you understand how applications store structured data, Redis introduces you to another important part of backend development: caching. When an application receives thousands of requests, repeatedly querying the main database for the same information can become inefficient.
            </p>
            <p className='mt-2'>
                Redis is an in-memory data store that developers commonly use for caching, session management, queues, and real-time application features. You can run it directly on your home server and connect your applications to it.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                Say you are developing an application that displays frequently accessed information. Instead of querying PostgreSQL every time, you can store frequently requested data in Redis and retrieve it much faster. You can experiment with:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Caching frequently accessed data.</li>
                <li>Managing user sessions.</li>
                <li>Implementing rate limiting.</li>
                <li>Building background job queues.</li>
                <li>Understanding in-memory databases.</li>
            </ul>
            <p className='mt-2'>
                You can run both PostgreSQL and Redis on the same home server and see how real-world backend applications use different storage systems together.
            </p>
            <p className='mt-2 font-semibold'>
                Note: for newer Redis versions, check the current licensing options before using it in a commercial or redistributed project.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://redis.io/' target='_blank' rel='noopener noreferrer'>https://redis.io/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>7. Appwrite – Your Own Backend-as-a-Service</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Appwrite.png"
                alt="Appwrite open-source backend platform"
            />
            <p className='mt-2'>
                If you have ever worked with Firebase or Supabase, you know how convenient Backend-as-a-Service platforms can be. They provide ready-made backend functionality so developers don't have to build everything from scratch. But what if you want similar functionality running on your own infrastructure?
            </p>
            <p className='mt-2'>
                Appwrite is an open-source backend platform that provides authentication, databases, file storage, functions, messaging, and real-time capabilities. Instead of building every backend component yourself, you can use its APIs and SDKs to integrate these features into your application.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>This is particularly interesting if you enjoy building small applications and experimenting with different technologies. For example, you could:</p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Build a mobile application with user authentication.</li>
                <li>Create a web application with database integration.</li>
                <li>Experiment with file uploads and storage.</li>
                <li>Build applications that use real-time updates.</li>
                <li>Run your own backend services without relying on Appwrite Cloud.</li>
            </ul>
            <p className='mt-2'>
                You can even use the same SDKs when developing against your self-hosted instance. Keep in mind that Appwrite is a relatively large stack compared with the other tools on this list. Its documented minimum requirements include 4 GB RAM, so consider it a later addition to a small home lab.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://appwrite.io/' target='_blank' rel='noopener noreferrer'>https://appwrite.io/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>8. GlitchTip – Your Own Error Tracking Platform</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/GlitchTip.png"
                alt="GlitchTip open-source error tracking"
            />
            <p className='mt-2'>
                One thing that often gets ignored while developing an application is error monitoring. We spend hours writing code and testing features, but what happens when an application starts throwing errors after deployment? This is where tools like Sentry become useful.
            </p>
            <p className='mt-2'>
                GlitchTip is an open-source error tracking platform that provides a self-hosted alternative to Sentry. It collects application errors and exceptions, helping you understand what went wrong and where to investigate.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                Imagine you have deployed a small application on your home server. Everything works perfectly during development, but after a few days, users start encountering unexpected errors. Instead of manually checking logs every time, you can integrate GlitchTip into your application and send error reports to your own server. You can:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>Track application exceptions.</li>
                <li>Identify recurring errors.</li>
                <li>Monitor performance.</li>
                <li>Receive alerts.</li>
                <li>Investigate issues after deployment.</li>
            </ul>
            <p className='mt-2'>
                It is also compatible with Sentry client SDKs, which makes it easier to integrate into applications that already use supported Sentry instrumentation. For a home lab, this is a nice way to learn how production applications are monitored.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://glitchtip.com/' target='_blank' rel='noopener noreferrer'>https://glitchtip.com/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>9. Grafana – Monitor Everything Running on Your Server</h1>
            <p className='mt-2'>
                By now, if you have installed a few of these applications, you will probably start wondering: how do I know whether my server is actually handling everything properly? How much RAM is being used? Is the CPU running at full capacity? Are my applications consuming too many resources? This is where Grafana comes in.
            </p>
            <p className='mt-2'>
                Grafana is an open-source monitoring and visualisation platform that helps you create dashboards using metrics, logs, and other data sources. You can connect it to monitoring systems and build dashboards that show what is happening inside your home lab.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                Instead of constantly opening the terminal and checking system statistics, you can create a dashboard that displays everything in one place. For example, you can monitor:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>CPU utilisation.</li>
                <li>RAM consumption.</li>
                <li>Disk usage.</li>
                <li>Network traffic.</li>
                <li>Application performance.</li>
                <li>Server availability.</li>
            </ul>
            <p className='mt-2'>
                You can even create alerts when certain resource limits are reached. This becomes particularly useful when you start running multiple applications on the same machine, especially on older hardware like an HP EliteDesk.
            </p>
            <p className='mt-2 font-semibold'>
                Note: Grafana visualises data. You generally need a metrics or logs collection system, such as Prometheus, to provide that data.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://grafana.com/oss/grafana/' target='_blank' rel='noopener noreferrer'>https://grafana.com/oss/grafana/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>10. Portainer – Manage All Your Docker Containers</h1>
            <img
                className="max-h-[600px] w-full mx-auto rounded-lg mt-2"
                src="https://cdn.staropstech.com/starops/Blogs/Top_Ten_Free_Developer/Portainer.png"
                alt="Portainer Docker container management"
            />
            <p className='mt-2'>
                If you start installing multiple applications on your home server, you will eventually become familiar with Docker, which makes it easier to package and run applications in isolated containers. However, managing multiple containers through the command line can become confusing, especially when you are just getting started.
            </p>
            <p className='mt-2'>
                Portainer Community Edition provides a web-based interface for managing Docker containers and other supported container environments. Instead of remembering every Docker command, you can manage much of your container infrastructure through a browser.
            </p>
            <p className='mt-2 font-semibold'>Why is it useful on a home lab?</p>
            <p className='mt-2'>
                Imagine running Forgejo, PostgreSQL, Redis, Grafana, and several other applications on your home server. You can use Portainer to:
            </p>
            <ul className='ml-6 list-disc space-y-1'>
                <li>View running containers.</li>
                <li>Start and stop applications.</li>
                <li>Check container logs.</li>
                <li>Monitor container resource usage.</li>
                <li>Manage Docker networks.</li>
                <li>Manage persistent volumes.</li>
                <li>Deploy container stacks.</li>
            </ul>
            <p className='mt-2'>
                It gives you a convenient overview of what is running on your server. For someone learning Docker and containerisation, Portainer is a great starting point, and it is worth installing quite early in a home lab setup because it makes managing everything else much easier.
            </p>
            <p className='mt-2 font-semibold'>
                Note: Portainer Community Edition is free and open source, although some advanced features are reserved for the paid Business Edition.
            </p>
            <p className='mt-2'>
                Website: <a className='text-blue-600 underline' href='https://www.portainer.io/' target='_blank' rel='noopener noreferrer'>https://www.portainer.io/</a>
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>So, Which Ones Should You Install First?</h1>
            <p className='mt-2'>
                After looking at these tools, you might be tempted to install all ten immediately. But take things slowly, especially if you are using older hardware. My HP EliteDesk has an Intel Core i5 6th-generation processor and 8 GB of RAM. It is perfectly fine for experimenting with lightweight services, but running every application simultaneously would not be a good idea.
            </p>
            <p className='mt-2'>If I were starting from scratch, I would divide the installation into stages:</p>
            <table className="table-auto w-full border border-gray-300 mt-2">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2 text-left">Stage</th>
                        <th className="border p-2 text-left">Goal</th>
                        <th className="border p-2 text-left">Tools</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border p-2 font-semibold">Stage 1</td>
                        <td className="border p-2">Build the foundation</td>
                        <td className="border p-2">Portainer, Forgejo, PostgreSQL</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Stage 2</td>
                        <td className="border p-2">Improve the development workflow</td>
                        <td className="border p-2">code-server, Woodpecker CI</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Stage 3</td>
                        <td className="border p-2">Experiment with backend services</td>
                        <td className="border p-2">Redis, GlitchTip</td>
                    </tr>
                    <tr>
                        <td className="border p-2 font-semibold">Stage 4</td>
                        <td className="border p-2">Explore more advanced services</td>
                        <td className="border p-2">Grafana, Appwrite, Jenkins</td>
                    </tr>
                </tbody>
            </table>
            <p className='mt-2'>
                This way, you can understand each application properly instead of installing everything and wondering why your server has suddenly become slow.
            </p>
            <br />

            <h1 className='text-2xl font-semibold'>Final Thoughts</h1>
            <p className='mt-2'>
                When I started this project, I was simply trying to find a use for an old HP EliteDesk that had been sitting unused for years. I didn't expect that upgrading its RAM and replacing its HDD with an SSD would eventually lead me into exploring Git hosting, containerisation, CI/CD pipelines, databases, and server monitoring.
            </p>
            <p className='mt-2'>
                But that's probably the most interesting part of building a home lab. You don't need an expensive server, enterprise hardware, or a collection of paid subscriptions to start learning how modern software infrastructure works. Sometimes, an old computer, a little curiosity, and a willingness to experiment are more than enough.
            </p>
            <p className='mt-2'>
                And who knows? That old machine sitting in your cupboard might just become your personal development playground. For now, I have plenty of things to experiment with, and I think this is only the beginning of my home lab journey.
            </p>
        </>
    )
}

export default SeventyEight