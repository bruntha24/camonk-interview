import { Blog } from '@/types/blog';

const mockBlogs: Blog[] = [
  {
    id: '1',
    title: 'The Future of Fintech in 2024',
    description:
      'Explore how fintech, AI, blockchain, and automation are reshaping accounting, auditing, and financial advisory roles in 2024 and beyond. Discover key tools, skills, and trends finance professionals must master to stay ahead.',
    content: `
      <h2>The Rise of Automated Accounting</h2>
      <p>
        Fintech innovation is redefining how financial data is processed, analyzed, and acted upon.
        Automated accounting systems powered by artificial intelligence are enabling professionals
        to move beyond manual bookkeeping and focus on high-value strategic work. Routine tasks
        like payroll, reconciliations, and expense management are increasingly automated,
        allowing accountants to focus on insights and advisory services.
      </p>

      <ul>
        <li><strong>Strategic Financial Planning (FP&amp;A):</strong> Predictive analytics and real-time dashboards enable proactive decision-making.</li>
        <li><strong>Risk Management &amp; Compliance Auditing:</strong> AI-driven anomaly detection improves accuracy and reduces fraud risk.</li>
        <li><strong>Advisory Services:</strong> Accountants are evolving into growth partners driving sustainability and scalability.</li>
      </ul>

      <h2>Blockchain: Beyond Cryptocurrency</h2>
      <p>
        Blockchain technology is gaining traction in auditing and financial verification.
        Immutable ledgers improve transparency, reduce reconciliation efforts, and build trust
        across stakeholders. Organizations are leveraging private blockchains for internal auditing
        and smart contracts for real-time verification of transactions.
      </p>

      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Technology</th>
            <th>Use Case</th>
            <th>Impact</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>AI Accounting Tools</td>
            <td>Automated bookkeeping, predictive analysis</td>
            <td>Increases efficiency and accuracy by 70%</td>
          </tr>
          <tr>
            <td>Blockchain Ledger</td>
            <td>Audit trail, transaction verification</td>
            <td>Improves transparency, reduces audit time</td>
          </tr>
          <tr>
            <td>Cloud ERP Systems</td>
            <td>Centralized finance management</td>
            <td>Real-time reporting and collaboration</td>
          </tr>
        </tbody>
      </table>

      <blockquote>
        The accountant of the future will be a data scientist, a storyteller,
        and a strategic partner, all rolled into one.
      </blockquote>

      <h2>Preparing for the Shift</h2>
      <p>
        To remain relevant in a fintech-driven world, finance professionals must continuously upskill.
        Understanding emerging technologies is essential. Modern CAs are expected to combine
        financial expertise with technical know-how to deliver actionable insights and strategic advice.
      </p>

      <ul>
        <li>Python for financial automation and analysis</li>
        <li>Power BI and advanced data visualization</li>
        <li>AI-driven ERP systems and intelligent workflows</li>
        <li>Cloud accounting platforms and fintech APIs</li>
        <li>Cybersecurity awareness for financial data</li>
        <li>Robotic Process Automation (RPA) for repetitive tasks</li>
      </ul>

      <h2>Key Trends to Watch in 2024</h2>
      <ol>
        <li><strong>Embedded Finance:</strong> Financial services integrated within business workflows and apps.</li>
        <li><strong>RegTech Solutions:</strong> Regulatory compliance automated via software and AI.</li>
        <li><strong>AI-Driven Advisory:</strong> Insights and recommendations generated from real-time data analytics.</li>
        <li><strong>Green Finance & Sustainability:</strong> ESG reporting and sustainable investment analysis using advanced tools.</li>
      </ol>

      <h2>Conclusion</h2>
      <p>
        2024 marks a pivotal year for the accounting profession. Technology is not replacing accountants;
        instead, it is amplifying their role as strategic advisors. Finance professionals who embrace
        AI, blockchain, automation, and continuous learning will drive value, innovation, and trust
        in the evolving financial landscape.
      </p>
    `,
    category: 'Finance',
    readTime: 7,
    publishedAt: '2024-10-24',
    image:
      'https://plus.unsplash.com/premium_photo-1664476845274-27c2dabdd7f0?q=80&w=400&auto=format&fit=crop',
    author: {
      id: 'a5',
      name: 'Arjun Mehta',
      role: 'Senior Financial Analyst',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    },
    featured: true,
    likes: 421,
    comments: 86,
  },
  {
    id: '2',
    title: 'Future of Fintech',
    description: 'Fintech is rapidly transforming the accounting and finance world. Discover the emerging trends, technologies, and skills finance professionals need to excel in 2024 and beyond.',
    content: `
      <h2>Fintech Revolution: Beyond Traditional Accounting</h2>
      <p>
        Fintech is no longer a buzzword — it is redefining the way finance professionals work. 
        From automated bookkeeping to predictive analytics, finance roles are evolving into tech-driven strategic positions.
        Professionals who embrace these changes are positioned to become key business advisors.
      </p>

      <h2>Top Fintech Technologies to Watch</h2>
      <ul>
        <li><strong>AI & Machine Learning:</strong> Forecasting financial trends, automating reporting, and detecting anomalies.</li>
        <li><strong>Blockchain:</strong> Creating secure and transparent financial transactions.</li>
        <li><strong>RPA (Robotic Process Automation):</strong> Streamlining repetitive tasks such as invoice processing and reconciliation.</li>
        <li><strong>Cloud Accounting Platforms:</strong> Real-time collaboration and remote financial management.</li>
        <li><strong>Open Banking APIs:</strong> Seamless integration of third-party financial services.</li>
      </ul>

      <h2>Emerging Career Roles in Fintech</h2>
      <p>
        The finance professional of 2024 is expected to wear multiple hats. Emerging roles include:
      </p>
      <ul>
        <li>Fintech Analyst – evaluating and implementing technology solutions.</li>
        <li>AI Financial Strategist – using predictive models for business decisions.</li>
        <li>Blockchain Auditor – ensuring transparent and compliant transactions.</li>
        <li>RegTech Specialist – leveraging regulatory technology to maintain compliance efficiently.</li>
      </ul>

      <h2>Small Table: Skills, Tools, and Benefits</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Key Tools</th>
            <th>Benefit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Predictive Analytics</td>
            <td>Python, R, Power BI</td>
            <td>Enables proactive decision-making and risk assessment</td>
          </tr>
          <tr>
            <td>Automation</td>
            <td>UiPath, Blue Prism, Automation Anywhere</td>
            <td>Reduces errors and operational costs</td>
          </tr>
          <tr>
            <td>Blockchain Implementation</td>
            <td>Ethereum, Hyperledger</td>
            <td>Enhances security and transparency in audits</td>
          </tr>
          <tr>
            <td>Cloud Finance Management</td>
            <td>NetSuite, QuickBooks Online, Xero</td>
            <td>Facilitates collaboration and real-time reporting</td>
          </tr>
        </tbody>
      </table>

      <h2>Preparing for 2024 and Beyond</h2>
      <p>
        Staying relevant requires intentional upskilling. Here’s what professionals should focus on:
      </p>
      <ul>
        <li>Learn AI-driven accounting tools to automate reporting and reconciliation.</li>
        <li>Master cloud-based ERP and accounting platforms.</li>
        <li>Understand blockchain principles and smart contracts.</li>
        <li>Develop data visualization and predictive analytics skills.</li>
        <li>Stay informed about cybersecurity and regulatory technology updates.</li>
      </ul>

      <h2>Fintech Trends Impacting Careers</h2>
      <ol>
        <li><strong>Embedded Finance:</strong> Integrating financial services into non-financial apps for seamless transactions.</li>
        <li><strong>AI-Powered Risk Assessment:</strong> Enhancing decision-making in lending, auditing, and forecasting.</li>
        <li><strong>Digital-First Banking:</strong> Shaping new opportunities for finance professionals in digital advisory roles.</li>
        <li><strong>RegTech Expansion:</strong> Automating compliance and audit processes for faster and more accurate results.</li>
      </ol>

      <blockquote>
        Finance professionals of the future will combine domain expertise with technology mastery to become indispensable strategic advisors.
      </blockquote>

      <h2>Conclusion</h2>
      <p>
        Fintech is not just transforming tools and processes—it is redefining careers. 
        Professionals who embrace AI, blockchain, automation, and cloud technologies will not only survive but thrive in 2024 and beyond. 
        Adaptability, continuous learning, and strategic thinking are the keys to success in this evolving landscape.
      </p>
    `,
    category: 'Finance',
    readTime: 9,
    publishedAt: '2026-01-17',
    image: 'https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?q=80&w=400&auto=format&fit=crop',
    author: {
      id: 'a9',
      name: 'Sneha Kapoor',
      role: 'Fintech Consultant & Analyst',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop',
    },
    featured: true,
    likes: 512,
    comments: 102,
  },
  {
    id: '3',
    title: 'ACE Your CA Finals: Strategies for Success',
    description: 'Master the strategies, techniques, and mindset to excel in your CA finals. Learn time management, effective study plans, and exam-focused tips to achieve top results.',
    content: `
      <div class="flex justify-between items-center mb-4">
        <span class="text-sm text-muted-foreground">5 hours ago</span>
      </div>

      <h2>Creating a Winning Study Plan</h2>
      <p>
        Success in the CA finals begins with a well-structured study plan. Divide your syllabus into manageable sections and allocate time based on your strengths and weaknesses.
      </p>
      <ul>
        <li>Break down chapters into daily and weekly goals.</li>
        <li>Use active recall and spaced repetition for better retention.</li>
        <li>Include short breaks to maintain focus and reduce burnout.</li>
      </ul>

      <h2>Time Management Techniques</h2>
      <p>
        Efficient time management can make or break your preparation. Focus on maximizing productivity:
      </p>
      <ul>
        <li>Set realistic daily targets and track progress regularly.</li>
        <li>Use the Pomodoro technique: 25-minute focused sessions followed by 5-minute breaks.</li>
        <li>Prioritize difficult topics first when your mind is fresh.</li>
      </ul>

      <h2>Exam-Focused Revision Strategies</h2>
      <p>
        Tailoring your revision to exam requirements is crucial. Focus on understanding concepts rather than rote memorization.
      </p>
      <ul>
        <li>Create summary notes for quick revision of complex topics.</li>
        <li>Solve previous years’ question papers and mock tests.</li>
        <li>Practice time-bound answers to simulate exam conditions.</li>
      </ul>

      <h2>Maintaining Mental & Physical Wellbeing</h2>
      <p>
        A calm and healthy mind enhances learning efficiency. Ensure that your study routine balances mental and physical health.
      </p>
      <ul>
        <li>Get at least 7–8 hours of sleep every night.</li>
        <li>Exercise regularly to reduce stress and boost concentration.</li>
        <li>Practice mindfulness or meditation to stay focused during long study sessions.</li>
      </ul>

      <h2>Small Table: Subject-Wise Focus for Finals</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Key Focus Areas</th>
            <th>Recommended Practice</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Accounting</td>
            <td>Financial Statements, Consolidation, AS & Ind AS</td>
            <td>Mock papers & problem-solving exercises</td>
          </tr>
          <tr>
            <td>Auditing & Assurance</td>
            <td>Audit Procedures, Standards, Practical Case Studies</td>
            <td>Previous years’ questions & checklist-based revision</td>
          </tr>
          <tr>
            <td>Taxation</td>
            <td>Direct & Indirect Tax laws, GST updates</td>
            <td>Solve recent assessments & case laws</td>
          </tr>
          <tr>
            <td>Financial Management</td>
            <td>Capital Budgeting, Risk Management, Working Capital</td>
            <td>Practical scenarios & formula application</td>
          </tr>
          <tr>
            <td>Strategic Management</td>
            <td>Business Strategy, Corporate Governance</td>
            <td>Case study analysis & notes revision</td>
          </tr>
        </tbody>
      </table>

      <h2>Tips from Top Scorers</h2>
      <ul>
        <li>Focus on understanding rather than memorizing concepts.</li>
        <li>Practice previous years’ questions under timed conditions.</li>
        <li>Regularly review and revise weak areas to gain confidence.</li>
        <li>Maintain a positive mindset and visualize exam success.</li>
      </ul>

      <h2>Conclusion</h2>
      <p>
        ACEing your CA finals is a combination of strategy, dedication, and smart preparation. By following a disciplined study plan, using exam-focused techniques, and balancing your wellbeing, you can approach the exam with confidence and maximize your performance.
      </p>
    `,
    category: 'Career',
    readTime: 7,
    publishedAt: '2026-01-15',
    image: 'https://plus.unsplash.com/premium_photo-1664298483233-d0d88dab2cab?q=80&w=400&auto=format&fit=crop',

    author: {
      id: 'a6',
      name: 'Ritika Sharma',
      role: 'CA Mentor & Career Coach',
      avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop',
    },
    likes: 204,
    comments: 39,
  },
   {
    id: '4',
    title: 'Understanding Tax Reforms: Key Changes Every Professional Should Know',
    description: 'Stay ahead of the latest tax reforms. Learn about recent changes in corporate and personal taxation, their implications, and how professionals can adapt effectively.',
    content: `
      <div class="flex justify-between items-center mb-4">
        <span class="text-sm text-muted-foreground">3 hours ago</span>
      </div>

      <h2>Why Tax Reforms Matter</h2>
      <p>
        Tax reforms impact businesses, individuals, and the economy at large. Understanding these changes is crucial for accountants, auditors, and finance professionals to ensure compliance, optimize tax planning, and advise clients accurately.
      </p>

      <h2>Major Recent Tax Reforms</h2>
      <ul>
        <li><strong>Corporate Tax Adjustments:</strong> Changes in tax rates and incentives for startups and SMEs.</li>
        <li><strong>GST Updates:</strong> Simplification of filing processes, new e-invoicing rules, and sector-specific GST rates.</li>
        <li><strong>Income Tax Changes:</strong> Modifications in slab rates, deductions, and exemptions for salaried professionals and businesses.</li>
        <li><strong>International Taxation:</strong> New rules around digital services, transfer pricing, and global minimum tax compliance.</li>
        <li><strong>Compliance & Reporting:</strong> Stricter deadlines, penalty structures, and digital reporting requirements.</li>
      </ul>

      <h2>Small Table: Tax Reform vs. Key Impact vs. Action Required</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Tax Reform</th>
            <th>Key Impact</th>
            <th>Recommended Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Corporate Tax Rate Changes</td>
            <td>Startups and SMEs benefit from lower effective tax</td>
            <td>Revise financial projections and advise clients on tax planning</td>
          </tr>
          <tr>
            <td>GST Filing Updates</td>
            <td>Reduced complexity, new digital compliance requirements</td>
            <td>Update accounting software and train teams on new e-invoicing rules</td>
          </tr>
          <tr>
            <td>Income Tax Slab Adjustments</td>
            <td>Different deductions and exemptions available</td>
            <td>Recalculate client tax liabilities and optimize savings</td>
          </tr>
          <tr>
            <td>International Tax Compliance</td>
            <td>Increased reporting for digital businesses</td>
            <td>Ensure global tax compliance and monitor cross-border transactions</td>
          </tr>
        </tbody>
      </table>

      <h2>Practical Tips for Professionals</h2>
      <ul>
        <li>Attend webinars and workshops on the latest tax amendments.</li>
        <li>Subscribe to government notifications and circulars.</li>
        <li>Leverage tax software for accurate and timely reporting.</li>
        <li>Collaborate with peers and experts to understand complex changes.</li>
        <li>Review client portfolios periodically to align with new rules.</li>
      </ul>

      <h2>Conclusion</h2>
      <p>
        Tax reforms are continuous and evolving. Professionals who stay informed, adapt quickly, and leverage technology will not only ensure compliance but also provide strategic insights to their clients or organizations. Knowledge of these reforms is a critical differentiator in today’s competitive financial landscape.
      </p>
    `,
    category: 'Finance',
    readTime: 7,
    publishedAt: '2026-01-12',
    image: 'https://plus.unsplash.com/premium_photo-1661319108415-5be9b5613f58?q=80&w=400&auto=format&fit=crop',
    author:{
      id: 'a8',
      name: 'Neha Kapoor',
      role: 'Tax Consultant & Policy Expert',
      avatar: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=150&h=150&fit=crop',
    },
    likes: 194,
    comments: 42,
  },
  {
    id: '5',
    title: 'Soft Skills for Auditors: Key Competencies for Career Growth',
    description: 'Auditing is more than numbers. Learn the essential soft skills auditors need to communicate effectively, manage teams, and add strategic value to organizations.',
    content: `
      <div class="flex justify-between items-center mb-4">
        <span class="text-sm text-muted-foreground">2 days ago</span>
      </div>

      <h2>Why Soft Skills Matter in Auditing</h2>
      <p>
        While technical knowledge forms the foundation of auditing, soft skills determine an auditor’s effectiveness. Strong communication, problem-solving, and leadership skills help auditors convey findings clearly, collaborate efficiently, and influence decisions.
      </p>

      <h2>Top Soft Skills Every Auditor Should Master</h2>
      <ul>
        <li><strong>Communication:</strong> Ability to explain complex financial information in simple terms to clients and stakeholders.</li>
        <li><strong>Analytical Thinking:</strong> Identifying risks, anomalies, and opportunities in financial data.</li>
        <li><strong>Attention to Detail:</strong> Ensuring accuracy in reporting and compliance with regulations.</li>
        <li><strong>Teamwork & Collaboration:</strong> Working effectively with cross-functional teams to achieve audit goals.</li>
        <li><strong>Leadership & Influence:</strong> Guiding junior auditors and influencing management decisions with insights.</li>
        <li><strong>Adaptability:</strong> Responding to changing regulations, technologies, and client requirements.</li>
      </ul>

      <h2>Small Table: Skill, How to Develop, Career Impact</h2>
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Skill</th>
            <th>How to Develop</th>
            <th>Impact on Career</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Communication</td>
            <td>Attend workshops, practice report writing, and public speaking</td>
            <td>Improves stakeholder confidence and career visibility</td>
          </tr>
          <tr>
            <td>Analytical Thinking</td>
            <td>Engage in case studies, use data analytics tools, and simulate audits</td>
            <td>Enables proactive risk identification and solution-oriented auditing</td>
          </tr>
          <tr>
            <td>Leadership</td>
            <td>Mentor juniors, manage small audit teams, participate in leadership programs</td>
            <td>Prepares for managerial roles and strategic advisory positions</td>
          </tr>
          <tr>
            <td>Adaptability</td>
            <td>Learn new audit software, stay updated on regulations, take on diverse assignments</td>
            <td>Ensures long-term career resilience in a changing industry</td>
          </tr>
        </tbody>
      </table>

      <h2>Practical Tips for Soft Skill Development</h2>
      <ul>
        <li>Join professional networking groups and discussion forums.</li>
        <li>Seek regular feedback from supervisors and peers.</li>
        <li>Attend workshops and seminars on communication, leadership, and time management.</li>
        <li>Practice active listening in meetings and client interactions.</li>
        <li>Use mentorship opportunities to develop coaching and team management skills.</li>
      </ul>

      <h2>Conclusion</h2>
      <p>
        Auditing is no longer just a technical profession. Soft skills are essential for building trust, leading teams, and providing strategic insights. By continuously developing communication, leadership, adaptability, and analytical abilities, auditors can enhance their career prospects and add greater value to organizations.
      </p>
    `,
    category: 'Skills',
    readTime: 8,
    publishedAt: '2026-01-12',
    image: 'https://plus.unsplash.com/premium_photo-1661384384324-aa7881107c55?q=80&w=400&auto=format&fit=crop',
    author: {
      id: 'a7',
      name: 'Vikram Singh',
      role: 'Lead Auditor & Professional Trainer',
      avatar: 'https://images.unsplash.com/photo-1520975698515-9a3d3c3f9f06?w=150&h=150&fit=crop',
    },
    likes: 278,
    comments: 54,
  },
 {
  id: '6',
  title: 'Audit Automation Tools: Transforming the Auditor’s Workflow',
  description: 'Discover how audit automation tools are changing the way auditors work, improving accuracy, efficiency, and strategic insights in modern auditing.',
  content: `
    <h2>The Rise of Audit Automation</h2>
    <p>
      Auditing has traditionally been a labor-intensive process involving manual verification, reconciliation, and documentation. Audit automation tools leverage AI, RPA (Robotic Process Automation), and data analytics to streamline these tasks, enabling auditors to focus on strategic insights rather than repetitive work.
    </p>

    <h2>Key Benefits of Audit Automation Tools</h2>
    <ul>
      <li><strong>Efficiency:</strong> Automates repetitive tasks such as data extraction, invoice verification, and reconciliations.</li>
      <li><strong>Accuracy:</strong> Minimizes human errors and improves compliance with regulatory standards.</li>
      <li><strong>Real-Time Insights:</strong> Dashboards and analytics provide instant access to audit findings and anomalies.</li>
      <li><strong>Scalability:</strong> Handles large datasets and complex transactions efficiently.</li>
      <li><strong>Cost-Effectiveness:</strong> Reduces manual labor, allowing audit teams to focus on high-value tasks.</li>
    </ul>

    <h2>Popular Audit Automation Tools</h2>
    <table border="1" cellpadding="8" cellspacing="0">
      <thead>
        <tr>
          <th>Tool</th>
          <th>Primary Function</th>
          <th>Key Benefit</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>UiPath</td>
          <td>Robotic Process Automation for repetitive audit tasks</td>
          <td>Reduces manual data entry and reconciliation time</td>
        </tr>
        <tr>
          <td>CaseWare IDEA</td>
          <td>Data analysis and anomaly detection in financial datasets</td>
          <td>Improves risk assessment and error identification</td>
        </tr>
        <tr>
          <td>ACL Analytics</td>
          <td>Audit analytics and continuous monitoring</td>
          <td>Enhances audit quality and compliance tracking</td>
        </tr>
        <tr>
          <td>TeamMate+ Audit</td>
          <td>Workflow management for audit projects</td>
          <td>Streamlines audit planning, documentation, and review</td>
        </tr>
        <tr>
          <td>MindBridge Ai Auditor</td>
          <td>AI-driven anomaly detection and risk scoring</td>
          <td>Identifies high-risk transactions quickly for auditors</td>
        </tr>
      </tbody>
    </table>

    <h2>Implementing Audit Automation</h2>
    <p>
      To successfully integrate audit automation tools, organizations should:
    </p>
    <ul>
      <li>Identify repetitive and manual audit processes suitable for automation.</li>
      <li>Train audit teams on the selected software and tools.</li>
      <li>Maintain data quality and ensure secure access to financial datasets.</li>
      <li>Combine automation with professional judgment for risk assessment.</li>
      <li>Continuously monitor and update automated workflows to adapt to regulatory changes.</li>
    </ul>

    <h2>Future Outlook</h2>
    <p>
      As audit automation tools continue to evolve, auditors will increasingly focus on:
    </p>
    <ul>
      <li>Strategic advisory roles, leveraging insights from automated audits.</li>
      <li>Continuous monitoring of financial systems for anomalies in real-time.</li>
      <li>Integration of AI-driven predictive analytics into audit planning and risk assessment.</li>
    </ul>

    <blockquote>
      Automation is not replacing auditors—it is amplifying their expertise, allowing them to provide deeper insights and higher-value services.
    </blockquote>

    <h2>Conclusion</h2>
    <p>
      Audit automation tools are revolutionizing the profession by increasing efficiency, accuracy, and insight generation. Modern auditors who embrace these technologies can elevate their role from compliance enforcers to strategic advisors, driving value for their clients and organizations.
    </p>
  `,
  category: 'Technology',
  readTime: 7,
  publishedAt: '2026-01-10',
  image: 'https://images.unsplash.com/photo-1713461983836-de0a45009424?q=80&w=400&auto=format&fit=crop',
  author: {
    id: 'a4',
    name: 'Vikram Singh',
    role: 'Audit Technology Consultant',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
  },
  likes: 312,
  comments: 48,
}
];
  

// Simulated API calls
export const fetchBlogs = async (): Promise<Blog[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockBlogs;
};

export const fetchBlogById = async (id: string): Promise<Blog | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockBlogs.find(blog => blog.id === id) || null;
};    