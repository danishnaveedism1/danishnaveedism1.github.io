const projects=[
{id:'command-control',title:'Command & Control Centre',category:'Infrastructure & Security',date:'2026 · Current programme',org:'Aquaculture Malls Punjab',image:'control.jpg',overview:'Planning a centralized command and control architecture linking aquaculture mall sites to the PIU in Lahore, integrating surveillance, alerting, communications and secure infrastructure.',scope:['Site-level command and control room (CCR) planning with centralized monitoring at Lahore HQ.','IP surveillance, public address, IP PBX, fire and access control integration.','Managed network architecture and operator workflows for monitoring and escalation.'],outcome:'Designed as a scalable monitoring model for a multi-site government programme.',tech:['CCTV','MPLS','IP PBX','Access control','Operations']},
{id:'e-auction',title:'Public Water E-Auction',category:'Digital Transformation',date:'2026 · Departmental programme',org:'Aquaculture & Fisheries Department',image:'ponds.jpg',overview:'Technical coordination for a digital public-water auction process, bringing departmental workflows, auction operations, auditability and payment reporting into a single digital workflow.',scope:['Coordinated portal requirements and changes with PITB.','Supported workflow design from auction site publication and bidding through winner approval and payment reconciliation.','Built monitoring and reporting processes for auction outcomes and bidder securities.'],outcome:'Helped replace manual auction workflows with a trackable digital process.',tech:['E-governance','Workflow design','PSID','Analytics','Audit trails']},
{id:'mpls',title:'Enterprise MPLS & SDN',category:'Network Architecture',date:'2026 · Current programme',org:'Aquaculture Malls Punjab',image:'server.jpg',overview:'Multi-site enterprise network architecture designed to connect field infrastructure securely with centralized systems at Lahore HQ.',scope:['MPLS Layer 2 connectivity and CIR-based WAN design.','Segmented networks and centralized aggregation using enterprise switches and firewalls.','Security architecture leveraging Fortinet next-generation firewalls.'],outcome:'A common network foundation for surveillance, operational telemetry and enterprise applications.',tech:['MPLS L2','SDN','VLAN','Fortinet','CIR','Fiber']},
{id:'iot',title:'Industrial IoT & GIS',category:'Connected Infrastructure',date:'2026 · Current programme',org:'Aquaculture Malls Punjab',image:'ponds.jpg',overview:'Architecture and planning for aquaculture telemetry, centralized data ingestion and operational monitoring across field sites.',scope:['IoT sensor ecosystem and SCADA integration for operational data collection.','Secure transmission of site data to central systems for predictive analysis and emergency alerts.','GIS dashboards and Power BI reporting for management visibility.'],outcome:'Designed to support centralized operational awareness and data-driven decision-making.',tech:['IIoT','SCADA','GIS','Power BI','Data modeling']},
{id:'data-center',title:'S2D Data Centre',category:'Systems & Cloud',date:'2026 · Current programme',org:'Aquaculture Malls Punjab',image:'server.jpg',overview:'Storage Spaces Direct architecture for application hosting, high availability and ingestion of GIS and operational datasets.',scope:['Scalable storage and compute infrastructure.','Design of centralized application hosting and enterprise data services.','Planning for continuity, reliability and secure remote administration.'],outcome:'Infrastructure foundation for mission-critical applications and centralized analytics.',tech:['S2D','Windows Server','High availability','Enterprise storage']},
{id:'hospital-hmis',title:'Hospital Management Systems',category:'Digital Transformation',date:'2018–2025',org:'THQ Hospital Shorkot',image:'hospital.jpg',overview:'Digitalization of hospital operations and reporting, supporting high-volume patient services and medicine inventory through connected systems.',scope:['Centralized hospital management workflows spanning desktop, web and mobile applications.','Digital reporting and data analysis for forecasting patient and medication needs.','Dedicated connectivity and server infrastructure for essential hospital services.'],outcome:'Supported a hospital handling 40,000+ OPD visits, 6,000+ emergency cases and 3,000+ indoor patients as reported in the CV.',tech:['HMIS','SQL Server','Web systems','Data analysis','IT operations']},
{id:'dispatch',title:'Digital Diary & Dispatch',category:'Software Development',date:'2019',org:'THQ Hospital Shorkot',image:'hospital.jpg',overview:'Designed and developed a custom web-based application to replace paper diary and dispatch records.',scope:['Developed the application voluntarily using ASP.NET and SQL Server.','Enabled multi-user record keeping, search and reporting.','Addressed manual record-related audit concerns with traceable digital workflows.'],outcome:'Reduced dependence on manual records and improved accountability and access.',tech:['ASP.NET','SQL Server','C#','Workflow automation']},
{id:'surveillance',title:'IP Surveillance Deployment',category:'Infrastructure & Security',date:'2018–2025',org:'THQ Hospital Shorkot',image:'control.jpg',overview:'Deployment of a 48-camera IP surveillance system for comprehensive monitoring and remote access.',scope:['PTZ, bullet and dome IP camera integration.','24/7 remote live viewing and playback over a dedicated internet connection.','Network and recording infrastructure planning and administration.'],outcome:'Centralized monitoring and recorded video access across hospital operations.',tech:['IP CCTV','PTZ','LAN','Remote monitoring']},
{id:'procurement',title:'Procurement & Quality Assurance',category:'Governance & Operations',date:'2018–2025',org:'THQ Hospital Shorkot',image:'hospital.jpg',overview:'Concurrent responsibility for procurement and quality assurance during hospital IT leadership tenure.',scope:['Procurement operations and compliance documentation.','Implementation of PHC-mandated policies and infection control protocols.','Internal audit committee leadership and process improvement.'],outcome:'Combined technical service management with compliance and operational governance.',tech:['Procurement','Quality assurance','Internal audit','PHC']},
{id:'red-covid',title:'RED COVID Vaccination Campaign',category:'Public Service & Training',date:'2021',org:'THQ Hospital Shorkot',image:'hospital.jpg',overview:'Contributed to the RED COVID Vaccination Campaign as a Master Trainer, combining reporting, coordination and technology-supported service delivery.',scope:['Supported staff training and campaign coordination.','Contributed to public health reporting and monitoring.','Applied statistical reporting experience to operational needs.'],outcome:'Received a Certificate of Appreciation for the campaign.',tech:['Training','Public health reporting','Coordination']},
{id:'quality',title:'Hospital Quality & ISO Initiatives',category:'Governance & Operations',date:'2018–2023',org:'THQ Hospital Shorkot',image:'hospital.jpg',overview:'Quality assurance responsibilities alongside hospital IT operations, including process documentation and quality improvement initiatives.',scope:['Supported quality assurance and process compliance.','Contributed to documentation and policy implementation.','Led internal audit committee reviews and supported corrective actions.'],outcome:'Contributed to systematic service quality and compliance improvements.',tech:['Quality assurance','Process improvement','Compliance','Documentation']},
{id:'manet',title:'MANET Security Research',category:'Research & Engineering',date:'2016',org:'PIEAS, Islamabad',image:'server.jpg',overview:'Master’s thesis on black hole attack identification and mitigation in mobile ad hoc networks.',scope:['Studied the reliability and security of mobile ad hoc network routing.','Proposed an approach to improve malicious-node detection with reduced complexity.','Presented research at the PIEAS Research Summit.'],outcome:'Awarded the Certificate of Excellent Thesis by PIEAS.',tech:['MANET','Network forensics','Security research','Algorithms']},
{id:'cuda',title:'GPU & CUDA Engineering',category:'Research & Engineering',date:'Academic project',org:'Computer science portfolio',image:'server.jpg',overview:'Development of a CUDA library for Computational Fluid Dynamics simulations.',scope:['Parallel computational engineering using NVIDIA GPUs.','Performance-focused implementation of numerical simulations.','Exploration of high-performance computing using CUDA.'],outcome:'Developed a GPU-optimized research-oriented simulation library.',tech:['CUDA','NVIDIA GPUs','CFD','Parallel computing']},
{id:'dedicated-internet',title:'Dedicated Internet & Server Infrastructure',category:'Network Architecture',date:'August 2018',org:'THQ Hospital Shorkot',image:'server.jpg',overview:'Established dedicated wireless internet and static IP addressing for hospital web, remote storage and printing services.',scope:['Dedicated high-speed wireless link and five-static-IP pool for direct server access.','Supported remote storage, web hosting, printing, and connected clinical applications.','Designed connectivity to support reliable hospital systems and remote access.'],outcome:'Established dedicated connectivity and services for hospital digital operations.',tech:['Wireless','Static IP','Windows Server','Server administration']},
{id:'hrms-assets',title:'HRMS & Asset Management Applications',category:'Software Development',date:'2013–2014',org:'Glowing Star Construction and Real Estate Pvt Ltd',image:'hospital.jpg',overview:'Built enterprise HR and asset management web systems during an independent professional engineering engagement.',scope:['Application development in C# / ASP.NET with SQL Server.','Database design, queries, reports and Windows Server IIS deployment.','Office LAN implementation, structured cabling and network technical support.'],outcome:'Delivered internal web applications and supported secure, reliable IT operations.',tech:['ASP.NET','C#','SQL Server','IIS','LAN']},
{id:'optical-entry-test',title:'Automated Optical Entry Test System',category:'Research & Engineering',date:'2013',org:'Innovative Competition of Engineering',image:'server.jpg',overview:'Built an optical mark recognition entry-test system with a database for automated results and merit lists.',scope:['Automated optical mark recognition processing.','Organised candidate results and merit-list management.'],outcome:'Awarded third place in the software category at ICE 2013.',tech:['OMR','DBMS','Automation']},
{id:'dynamic-cms',title:'Dynamic Content Management System',category:'Software Development',date:'2012',org:'Innovative Competition of Engineering',image:'server.jpg',overview:'Created a dynamic content management system within a three-day competition deadline.',scope:['Rapid design and implementation of dynamic content management.','Delivered a working software solution within the competition timeline.'],outcome:'Awarded first place in software and second place overall at ICE 2012.',tech:['CMS','Web development','Rapid prototyping']}
];

const projectAmendments=[
{id:'command-control',title:'Centralised Command-and-Control Centre & Operational Dashboard',overview:'Designed a centralized command-and-control centre (CCC) in Lahore and site-level control rooms (CCRs) with a video wall and coordinated operational dashboards for Aquaculture Malls Punjab.',scope:['Integrated construction monitoring, fleet GIS, logistics, staff attendance and site status into a management view.','Planned CCTV, live feeds, IP PBX, public address, RFID, access control, UVSS, fire detection, incident escalation and emergency alerts.','Coordinated secure site monitoring and decision support using GIS, Power BI, Industrial IoT and SCADA for water quality and fish density.'],outcome:'Designed to consolidate management visibility, operational status and security events across remote sites.',tech:['CCC','CCR','CCTV','GIS','Power BI','RFID','IP PBX','UVSS','SCADA']},
{id:'e-auction',title:'Punjab Public Waters E-Auction',overview:'Provincial-scale digital auction transformation delivered with PITB within three months across four schedules, integrating end-to-end online bidding, PSID payments, PayZen and reconciliation.',scope:['183 planned sites; 159 finalised records; 155 distinct public-water sites; 402 auction attempts across four schedules.','Reconciled PKR 2,301,687,001 in classified payments: 833 transactions, 347 department allocations worth PKR 1,014,429,039 and 486 bidder-refund allocations worth PKR 1,287,257,962.','Supported online bidding, winner approval, bid-security workflows, PSID, PayZen, automated ledgers, refund allocations and settlement reporting.','Largest active three-year award: PKR 485.4 million, Chashma Lake. Built automated workflows, performance and revenue dashboards and central data architecture.'],outcome:'Delivered a traceable digital process with reconciliation and allocations; bank-side settlement confirmation is outside this reported reconciliation figure.',tech:['E-governance','Workflow design','PSID','PayZen','Analytics','Audit trails','Financial reconciliation']},
{id:'mpls',title:'Enterprise Networking, MPLS & SD-WAN',overview:'Led architecture, technical planning, procurement and implementation of multi-site infrastructure supporting 1,000+ users and centralized management across Aquaculture Malls Punjab.',scope:['MPLS Layer-2 WAN and SD-WAN, dedicated CIR, fibre backbone and structured cabling between satellite sites and Lahore HQ.','Core and managed PoE switching, enterprise Wi-Fi, VLAN segmentation, traffic shaping, redundant uplinks and monitoring.','Fortinet NGFW security and connectivity for CCC, CCTV, IP PBX, access control, PA, S2D data centre, telemetry and GIS.'],outcome:'Multi-site architecture supporting centralized services, monitoring, security and enterprise applications.',tech:['MPLS L2','SD-WAN','SDN','VLAN','Fortinet','CIR','Fibre','PoE']},
{id:'iot',scope:['Industrial IoT sensors and SCADA integration for water quality and fish density.','Secure telemetry to central systems for predictive analysis, emergency and operational alerts.','Real-time GIS dashboards, Power BI modelling, forecasting, executive reporting.']},
{id:'data-center',scope:['Storage Spaces Direct resilient storage and scalable high-availability infrastructure.','Central application hosting, hybrid services and enterprise data services, including GIS datasets.','Planning and deployment for web portals, Android applications, email and continuity.']},
{id:'hospital-hmis',date:'June 2018 — Dec 2025',scope:['Integrated 40+ health-management applications, including desktop, web and mobile systems for clinical, pharmacy and administrative workflows.','HMIS queue, patient records, prescription, diagnostics, pharmacy and reporting modules, supporting paperless records.','Digital reporting and forecasting for medicines and patient visits; dedicated server and network infrastructure.'],outcome:'Supported over 1,000 network clients and hospital operations handling reported volumes of 40,000+ OPD visits, 6,000+ emergency cases and 3,000+ indoor patients.'},
{id:'dispatch',date:'March 2019'},
{id:'manet',date:'November 2016'}
];
for(const patch of projectAmendments)Object.assign(projects.find(p=>p.id===patch.id),patch);

const projectMeta={
  'command-control':{impact:'Lahore CCC + Site CCRs',focal:'50% 42%',tone:'tone-net',group:'Infrastructure & Security'},
  'e-auction':{impact:'PKR 2.302B Reconciled',focal:'40% 55%',tone:'tone-gov',group:'Digital Transformation'},
  'mpls':{impact:'1,000+ Enterprise Users',focal:'55% 45%',tone:'tone-net',group:'Network & Cloud'},
  'iot':{impact:'IIoT · SCADA · GIS',focal:'65% 45%',tone:'tone-gov',group:'Network & Cloud'},
  'data-center':{impact:'S2D High Availability',focal:'30% 40%',tone:'tone-net',group:'Network & Cloud'},
  'hospital-hmis':{impact:'40+ Apps · 40K+ OPD',focal:'50% 35%',tone:'tone-gov',group:'Digital Transformation'},
  'dispatch':{impact:'ASP.NET Audit Workflow',focal:'72% 45%',tone:'tone-code',group:'Software Development'},
  'surveillance':{impact:'48 IP Cameras · 24/7',focal:'30% 45%',tone:'tone-net',group:'Infrastructure & Security'},
  'procurement':{impact:'PHC & Internal Audit',focal:'30% 60%',tone:'tone-gov',group:'Governance & Research'},
  'red-covid':{impact:'Master Trainer Award',focal:'68% 35%',tone:'tone-gov',group:'Governance & Research'},
  'quality':{impact:'ISO & Compliance Ops',focal:'45% 65%',tone:'tone-gov',group:'Governance & Research'},
  'manet':{impact:'Excellent Thesis · PIEAS',focal:'65% 65%',tone:'tone-code',group:'Governance & Research'},
  'cuda':{impact:'NVIDIA GPU · CFD Lib',focal:'25% 55%',tone:'tone-code',group:'Governance & Research'},
  'dedicated-internet':{impact:'5 Static IPs · Wireless',focal:'45% 25%',tone:'tone-net',group:'Network & Cloud'},
  'hrms-assets':{impact:'C# · ASP.NET · IIS',focal:'55% 55%',tone:'tone-code',group:'Software Development'},
  'optical-entry-test':{impact:'3rd Place · ICE 2013',focal:'70% 30%',tone:'tone-code',group:'Governance & Research'},
  'dynamic-cms':{impact:'1st Software · ICE 2012',focal:'35% 30%',tone:'tone-code',group:'Software Development'}
};
projects.forEach((p,i)=>Object.assign(p,projectMeta[p.id]||{impact:p.category,focal:'50% 50%',tone:'tone-net',group:p.category},{num:String(i+1).padStart(2,'0')}));

const roles=[
{period:'14 Jan 2026 — Present',year:'2026',image:'control.jpg',title:'Project Manager IT',org:'Aquaculture Malls Punjab (PIU) · Aquaculture & Fisheries Department, Government of the Punjab',location:'Lahore, Pakistan',short:'Provincial digital transformation, enterprise architecture, infrastructure delivery and IT governance.',bullets:['Led the digital transformation of Punjab public-water auctions in coordination with PITB: four schedules in three months, 183 planned sites, 159 finalised records, 155 distinct public-water sites and 402 auction attempts.','Managed PSID and PayZen integration, bid-security workflows, digital ledgers and reconciliation of PKR 2.302 billion across 833 classified transactions: PKR 1.014 billion allocated to the department and PKR 1.287 billion allocated for bidder refunds. Allocations and reconciliation do not represent independent confirmation of bank settlement.','Designed executive dashboards for auction performance, revenue, reconciliation, settlement status and management decisions.','Designed the Lahore centralized command-and-control centre and site CCRs: video wall, construction monitoring, fleet GIS, logistics, attendance, CCTV, live video, public address, IP PBX, RFID/access control, UVSS, fire detection, alerts and escalation.','Led multi-site enterprise ICT architecture and implementation planning supporting 1,000+ users: MPLS Layer 2 WAN, SD-WAN, CIR links, enterprise Wi-Fi, fibre, structured cabling, VLANs, redundant connectivity, core switching and Fortinet next-generation firewalls.','Led S2D high-availability data-centre planning and deployment for GIS data and hybrid applications; managed web portals, Android applications and enterprise email.','Designed Industrial IoT, SCADA and GIS integration for water-quality telemetry, fish-density assessment, automated alerts and Power BI forecasts and dashboards.','Led technical specifications, procurement and technical evaluation, vendor coordination, project lifecycle management and enterprise system integration in the government regulatory environment.']},
{period:'1 Jan 2018 — 31 Dec 2025',year:'2018–25',image:'hospital.jpg',title:'IT / Statistical Officer',org:'THQ Hospital Shorkot · Health & Population Department, Government of the Punjab',location:'Shorkot, Pakistan',short:'Hospital IT, systems integration, network security, analytics, procurement and quality assurance.',bullets:['Designed and managed a centralized network serving 1,000+ clients and 40+ health applications; built an SDN architecture using Squid proxy, granular ACLs and caching, reducing response time by 40%.','Configured Cisco, MikroTik and TP-Link routers, switches and firewalls; implemented VLANs/XVLANs, mangle rules, multiple WANs, load balancing, failover redundancy and wireless radios.','Developed, migrated and administered web, email and data servers, connecting on-premise services with hybrid cloud infrastructure for remote management and troubleshooting.','Integrated 40+ hospital applications including HMIS queue, prescriptions, diagnostics, pharmacy, reporting and clinical workflows to support paperless operations.','Forecast patient-visit patterns and medicine needs, automated recordkeeping and statistical reporting for senior management.','Developed a multi-user ASP.NET / SQL Server Diary & Dispatch system to digitize correspondence and resolve audit observations.','Deployed 48 IP surveillance cameras, dedicated Internet and 24/7 remote monitoring and playback.','Held concurrent procurement and quality assurance duties; implemented healthcare commission policies, infection-control protocols and internal audit activities.']},
{period:'26 Oct 2016 — 30 Nov 2017',year:'2016–17',image:'ponds.jpg',title:'IT Officer',org:'Ghulam Rasool & Company Pvt Ltd',location:'Islamabad, Pakistan',short:'Enterprise connectivity and ICT operations across construction sites.',bullets:['Maintained IT infrastructure for 200+ users at five construction sites with 99.8% uptime during critical project phases.','Deployed long-range wireless highway communications, IP surveillance and emergency response communications across remote sites.','Automated monthly operations and financial reporting, reducing generation time from eight hours to 45 minutes.','Implemented data analytics tools that improved project monitoring and resource-allocation efficiency by 30%.']},
{period:'4 Dec 2013 — 16 Oct 2014',year:'2013–14',image:'server.jpg',title:'IT & Software Engineer',org:'Glowing Star Construction and Real Estate Pvt Ltd',location:'Islamabad, Pakistan',short:'Enterprise web application engineering and IT operations (independent professional engagement).',bullets:['Developed HRMS and asset management web applications using ASP.NET (C#) and SQL Server, including database design, queries and reporting.','Deployed applications on Windows Server IIS with secure access, data integrity and reliable performance.','Planned and implemented office LAN, structured cabling, IP addressing, routers, switches and wireless access points.','Provided systems and network support and troubleshooting, maintaining service continuity and gaining hands-on SDLC and deployment experience.']}
];

const groups=[
['Networking & infrastructure','MPLS Layer 2, SDN, SD-WAN, CIR, VLAN/XVLAN, VPN, Cisco, MikroTik, TP-Link, core/PoE switching, wireless, fibre & structured cabling, ICT hardware specifications, network administration, configuration, load balancing, WAN failover, Squid proxy, ACLs'],
['Cybersecurity & information assurance','Fortinet next-generation firewalls, firewall rules, access control, network security, Wireshark, Snort, Nmap, OWASP ZAP, Network Forensics, MANET security, internet governance'],
['Systems, cloud & data centre','Windows Server, Linux, IIS, Hybrid Cloud, S2D, VMware, Docker, OpenStack, web/email/data servers, high availability, data centre management'],
['Data & operational technology','Power BI, SQL Server, SSIS, GIS, IIoT, SCADA, telemetry, data modelling, forecasting, financial reconciliation, dashboards, data analysis'],
['Software engineering','ASP.NET, C#, Python, C/C++, Java, PHP, SQL, BASH, CUDA, OpenCL, GitHub, ICT software specifications, SDLC'],
['Delivery & governance','ICT Project Management, IT Project Lifecycle Management, Digital Transformation, IT Infrastructure Management, E-Governance, Technical Procurement, Vendor Management, IT Governance, Quality Assurance, Internal Audit, Stakeholder Management, IT Service Management, Digital Payment Integration, Command-and-Control Systems'],
['Professional tools','MS Project, Visio, Microsoft Word, Excel, PowerPoint, MATLAB, Adobe Creative Suite, documentation & reporting']
];

const education=[
{date:'3 Nov 2014 — 2 Nov 2016',title:'Master of Computer Sciences — Information System Security',org:'Pakistan Institute of Engineering & Applied Sciences (PIEAS), Islamabad',details:'CGPA 3.22 / 4.00 · EQF Level 7 · 59 credit hours · Excellent Thesis certificate',desc:'Research in mobile ad hoc network security, malicious-node detection, network reliability and forensics. Thesis: Black Hole Attack Identification and Mitigation in MANETs.',url:'https://www.pieas.edu.pk/'},
{date:'7 Sep 2009 — 1 Jul 2014',title:'Bachelor of Applied Sciences in Computer Sciences',org:'Bahauddin Zakariya University (BZU), Multan',details:'CGPA 3.27 / 4.00 · EQF Level 6',desc:'Computer science, databases, applied computing and award-winning software projects, including OMR-based testing and a dynamic CMS.',url:'https://bzu.edu.pk/'},
{date:'4 Apr 2007 — 15 Aug 2009',title:'Intermediate / HSSC — F.Sc. Pre-Engineering',org:'BISE Faisalabad · Jhang, Pakistan',details:'EQF Level 4',desc:'Higher Secondary School Certificate, pre-engineering.',url:'https://bisefsd.edu.pk/'},
{date:'4 Apr 2004 — 28 Sep 2006',title:'Matriculation / SSC — Sciences',org:'FBISE Islamabad · Shorkot, Pakistan',details:'EQF Level 3',desc:'Secondary School Certificate in sciences.',url:'https://www.fbise.edu.pk/'}
];

const awards=[
['2021','Master Trainer','RED COVID Vaccination Campaign — Certificate of Appreciation'],
['2016','Certificate of Excellent Thesis','PIEAS · MANET security research'],
['2016','Research Presenter','PIEAS Research Summit — MANET security'],
['2014–2016','Merit-Based Scholarship','PIEAS'],
['2013','Third place · Software','Innovative Competition of Engineering — OMR-based entry test system'],
['2012','First place · Software','Second place overall — Innovative Competition of Engineering, dynamic CMS']
];

const regMarks=()=>'<span class="reg tl" aria-hidden="true"></span><span class="reg tr" aria-hidden="true"></span><span class="reg bl" aria-hidden="true"></span><span class="reg br" aria-hidden="true"></span>';

const stampSvg=`<div class="stamp-badge" aria-hidden="true"><svg class="stamp-ring" viewBox="0 0 120 120"><defs><path id="dn-stamp-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><circle cx="60" cy="60" r="56" fill="#f2eee7" stroke="#141312" stroke-width="2"/><text fill="#141312" font-size="8.7" font-weight="700" letter-spacing="2.3"><textPath href="#dn-stamp-path">INFOSEC PIEAS • 10.5+ YRS • IT LEADERSHIP •</textPath></text></svg><div class="stamp-core">MS</div></div>`;

const marqueeBand=(items,cls='')=>`<div class="marquee ${cls}" aria-hidden="true"><div class="marquee-track"><div class="marquee-inner">${items.map(t=>`<span class="marquee-item">${t}</span>`).join('')}</div><div class="marquee-inner">${items.map(t=>`<span class="marquee-item">${t}</span>`).join('')}</div></div></div>`;

let page=document.body.dataset.page;
const nav=[['index','Home'],['experience','Experience'],['projects','Projects'],['credentials','Skills & Education']];

const header=()=>`<div class="progress" id="progress"></div>
<header class="header${page!=='index'?' solid':''}" id="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="Danish Naveed home">
      <span class="monogram">DN</span>
      <span class="brand-text">Danish Naveed<small>Project Manager IT</small></span>
    </a>
    <nav class="nav" id="navigation" aria-label="Main navigation">
      ${nav.map(([p,n])=>`<a href="${p}.html" ${page===p?'aria-current="page"':''}><span class="nav-clip"><span data-t="${n}">${n}</span></span></a>`).join('')}
    </nav>
    <a class="btn primary header-contact" href="#contact">Let's connect</a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="mmenu" aria-label="Toggle navigation menu"><span></span><span></span></button>
  </div>
</header>
<div class="mmenu" id="mmenu" aria-hidden="true">
  <nav class="mmenu-links" aria-label="Mobile navigation">
    ${nav.map(([p,n])=>`<a href="${p}.html" ${page===p?'aria-current="page"':''}>${n}</a>`).join('')}
    <a href="resume.html">Print Résumé</a>
    <a href="#contact">Contact</a>
  </nav>
  <div class="mmenu-meta"><span>Lahore, Pakistan</span><span>danishnaveedism@gmail.com</span><span>+92 334 7757410</span></div>
</div>`;

const footerWord=()=>'DANISH NAVEED'.split('').map(ch=>ch===' '?'<span>&nbsp;</span>':`<span>${ch}</span>`).join('');

const contact=()=>`<section class="dark contact" id="contact">
  ${regMarks()}
  <div class="wrap">
    <div class="contact-grid">
      <div>
        <div class="kicker">Contact</div>
        <h2>LET'S<br>BUILD <span class="serif-it">better</span><span class="accent">.</span></h2>
        <p>Connect with me about IT leadership, enterprise infrastructure, technical programme delivery and digital transformation.</p>
      </div>
      <div class="contact-links">
        <a href="mailto:danishnaveedism@gmail.com"><div><small>Email</small><br>danishnaveedism@gmail.com</div><span>↗</span></a>
        <a href="https://www.linkedin.com/in/danishnaveedism" target="_blank" rel="noopener"><div><small>Professional network</small><br>LinkedIn / danishnaveedism</div><span>↗</span></a>
        <a href="mailto:danishnaveedism@live.com"><div><small>Alternate email</small><br>danishnaveedism@live.com</div><span>↗</span></a>
        <a href="tel:+923347757410"><div><small>Mobile</small><br>+92 334 7757410</div><span>↗</span></a>
        <a href="https://danishnaveedism1.github.io/" target="_blank" rel="noopener"><div><small>Website</small><br>danishnaveedism1.github.io</div><span>↗</span></a>
        <div class="buttons" style="margin-top:16px">
          <a class="btn light" href="resume.html">Print-ready résumé</a>
          <a class="btn light" href="projects.html">All 17 projects</a>
        </div>
      </div>
    </div>
    <div class="footer">
      <span>© 2026 Danish Naveed · Lahore, Pakistan</span>
      <button id="to-top">Back to top ↑</button>
    </div>
    <div class="footer-word" aria-hidden="true">${footerWord()}</div>
  </div>
</section>`;

const editCard=(p,i)=>`<a class="edit-card stagger-${(i%4)+1} reveal" href="projects.html#${p.id}" data-open-lb="${p.id}" data-cursor="VIEW CASE">
  <div class="edit-frame${i%2===1?' alt-shadow':''}">
    <img loading="lazy" src="assets/${p.image}" style="object-position:${p.focal}" alt="Illustrative imagery for ${p.title}">
    <div class="edit-badge"><span>${p.impact}</span><span class="year-pill">${p.date.split('·')[0].trim()}</span></div>
    <div class="edit-overlay"><strong>${p.title}</strong><small>${p.org}</small></div>
  </div>
  <div class="edit-meta"><span class="idx">${p.num}</span><span class="cat">${p.category}</span></div>
</a>`;

const home=()=>`<main id="main">
<section class="wrap hero">
  ${regMarks()}
  <div class="hero-left">
    <span class="kicker">IT leadership · Infrastructure · Security</span>
    <h1><span>DANISH</span><span class="second">NAVEED.</span></h1>
    <div class="hero-sub">Technology that <span class="serif-it">works.</span><br>Systems that <span class="serif-it">last.</span></div>
    <p class="hero-desc">Senior IT management and digital transformation professional with 10.5+ years of experience in enterprise ICT, cybersecurity, digital governance and technology project delivery across government and private organizations.</p>
    <div class="buttons">
      <a class="btn primary" href="projects.html">Explore 17 projects</a>
      <a class="btn" href="experience.html">Career résumé</a>
    </div>
  </div>
  <div class="hero-visual" data-depth="0.18">
    ${stampSvg}
    <div class="hero-photo" role="img" aria-label="Illustrative photograph of modern server infrastructure">
      <div class="image-caption"><small>Enterprise infrastructure · Concept imagery</small><strong>Connecting people, data & critical systems.</strong></div>
    </div>
    <div class="hero-ticket" data-depth="0.34">
      <small>Active Mandate · 2026</small>
      <b>PIU Lahore</b>
      <span>Aquaculture Malls Punjab · CCC &amp; E-Auction</span>
    </div>
  </div>
</section>

<section class="metrics" aria-label="Career highlights">
  <div class="wrap">
    <div class="metric"><strong>10.5+</strong><span>Years of IT experience</span></div>
    <div class="metric"><strong>2.302B</strong><span>PKR classified payments reconciled</span></div>
    <div class="metric"><strong>1,000+</strong><span>Users supported by enterprise architecture</span></div>
    <div class="metric"><strong>40+</strong><span>Health applications integrated</span></div>
  </div>
</section>

${marqueeBand(['MPLS Layer 2','SD-WAN','Fortinet NGFW','Punjab E-Auction','CCC & Site CCRs','IIoT & SCADA','S2D Data Centre','HMIS Integration'])}

<section class="wrap section about-grid reveal">
  <div>
    <span class="sec-num">No. 01 — Profile</span>
    <div class="kicker">Professional profile</div>
    <h2>BUILD.<br>CONNECT.<br><span class="serif-it">secure.</span></h2>
  </div>
  <div>
    <p class="lead">I bridge the gap between technical architecture, operational needs and project delivery.</p>
    <p>My background spans government technology programmes, healthcare IT and multi-site enterprise networks. I work across infrastructure, security, software, data analytics and stakeholder coordination — from planning through implementation and operations.</p>
    <div class="tags">${['MPLS & SDN','Enterprise IT','Network Security','Digital Transformation','IIoT & GIS','Programme Delivery'].map(x=>`<span class="tag">${x}</span>`).join('')}</div>
  </div>
</section>

<section class="dark section">
  ${regMarks()}
  <div class="wrap">
    <div class="section-head reveal">
      <div>
        <span class="sec-num">No. 02 — Selected Work</span>
        <div class="kicker">Project portfolio</div>
        <h2>THE <span class="serif-it">flagship</span> EDIT.</h2>
      </div>
      <p>From multi-site command centres and provincial e-auctions to hospital-wide systems — inspect any case study directly or browse all 17 projects.</p>
    </div>
    <div class="edit-grid" data-stagger-grid>${[projects[0],projects[1],projects[2],projects[5]].map(editCard).join('')}</div>
    <div class="buttons" style="margin-top:48px">
      <a href="projects.html" class="btn primary">Explore all 17 projects</a>
      <a href="projects.html#command-control" class="btn light">Open case reader</a>
    </div>
  </div>
</section>

<section class="section wrap">
  <div class="section-head reveal">
    <div>
      <span class="sec-num">No. 03 — Career Timeline</span>
      <div class="kicker">10.5+ Years</div>
      <h2>THE <span class="serif-it">journey.</span></h2>
    </div>
    <a class="btn" href="experience.html">Full experience</a>
  </div>
  <div class="career-list">
    ${roles.map(r=>`<a class="career-row reveal" href="experience.html" data-preview="assets/${r.image}" data-preview-label="${r.year} · ${r.location}"><time>${r.period}</time><div><h3>${r.title}</h3><p>${r.org}</p></div><p>${r.short}</p><span class="career-arrow" aria-hidden="true">→</span></a>`).join('')}
  </div>
</section>

<section class="section section-alt">
  <div class="wrap about-grid reveal">
    <div>
      <span class="sec-num">No. 04 — Academic &amp; Research</span>
      <div class="kicker">Research &amp; credentials</div>
      <h2>ENGINEERING<br><span class="serif-it">mindset.</span></h2>
    </div>
    <div>
      <p class="lead">Master of Computer Sciences, Information System Security — PIEAS.</p>
      <p>Certificate of Excellent Thesis for research into MANET security, with experience in network forensics, software engineering and GPU computing.</p>
      <div class="buttons" style="margin-top:24px"><a class="btn primary" href="credentials.html">Skills &amp; education</a></div>
    </div>
  </div>
</section>
</main>`;

const experience=()=>`<main id="main">
<section class="page-hero">
  ${regMarks()}
  <div class="wrap">
    <span class="sec-num">Career Dossier</span>
    <div class="kicker">Professional experience</div>
    <h1>BUILT THROUGH<br><span class="serif-it">experience.</span></h1>
    <p>10.5+ years across technology leadership, IT service delivery and enterprise infrastructure.</p>
    <div class="hero-stat-pills"><span>4 Leadership &amp; Engineering Roles</span><span>Lahore · Shorkot · Islamabad</span><span>1,000+ Enterprise Users</span></div>
  </div>
</section>
<section class="wrap section">
  ${roles.map(r=>`<article class="experience-row reveal"><div class="experience-date"><strong>${r.year}</strong><p>${r.period}</p><p style="margin-top:8px">${r.location}</p></div><div><h2>${r.title}</h2><h3>${r.org}</h3><p>${r.short}</p><ul>${r.bullets.map(b=>`<li>${b}</li>`).join('')}</ul></div></article>`).join('')}
  <div class="buttons" style="margin-top:34px"><a class="btn primary" href="projects.html">Explore project portfolio</a><a class="btn" href="credentials.html">View technical skills</a></div>
</section>
</main>`;

const projectFilterGroups=['All','Infrastructure & Security','Digital Transformation','Network & Cloud','Software Development','Governance & Research'];

const projectCardArchive=(p,i)=>`<article class="proj-card${i%2===1?' alt':''}${i%3===1?' offset-col':''} reveal" data-group="${p.group}" data-project-card="${p.id}" data-cursor="VIEW CASE">
  <div class="proj-media ${p.tone}">
    <img loading="lazy" src="assets/${p.image}" style="object-position:${p.focal}" alt="Illustrative imagery for ${p.title}">
    <div class="proj-top"><span class="proj-num">${p.num}</span><span class="proj-date">${p.impact}</span></div>
  </div>
  <div class="proj-content">
    <span class="proj-cat">${p.category} · ${p.date}</span>
    <h3>${p.title}</h3>
    <div class="proj-org">${p.org}</div>
    <p class="proj-desc">${p.overview}</p>
    <div class="tags">${p.tech.slice(0,4).map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    <div class="proj-foot">
      <button type="button" class="proj-open" data-open-lb="${p.id}">Inspect case study <span>→</span></button>
    </div>
  </div>
</article>`;

const projectSpotlightCard=p=>`<article class="pkg-card" data-cursor="OPEN CASE">
  <a class="pkg-poster" href="projects.html#${p.id}" data-open-lb="${p.id}">
    <div class="pkg-media">
      <img loading="lazy" src="assets/${p.image}" style="object-position:${p.focal}" alt="Illustrative imagery for ${p.title}">
      <span class="pkg-num">CASE ${p.num}</span>
      <span class="pkg-impact">${p.impact}</span>
    </div>
    <div class="pkg-body">
      <div>
        <span class="category">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.overview}</p>
      </div>
      <div class="pkg-foot"><span>${p.org}</span><span>Open →</span></div>
    </div>
  </a>
</article>`;

const projectPage=()=>`<main id="main">
<section class="page-hero">
  ${regMarks()}
  <div class="wrap">
    <span class="sec-num">Project Portfolio · 2012 — 2026</span>
    <div class="kicker">17 Case Studies</div>
    <h1>THE <span class="serif-it">work</span><br>BEHIND IT.</h1>
    <p>Explore flagship programmes in the horizontal spotlight, filter all 17 case studies in the dark archive, or scan the interactive index below.</p>
    <div class="hero-stat-pills"><span>17 Unique Case Studies</span><span>Flagship 2026 Programmes</span><span>Click Any Card for Full Dossier</span></div>
  </div>
</section>

<section class="spotlight-sec" aria-label="Flagship projects spotlight">
  <div class="wrap spotlight-head reveal">
    <div>
      <span class="sec-num">No. 01 — Flagship Spotlight</span>
      <h2>PROGRAMME <span class="serif-it">highlights.</span></h2>
    </div>
    <div class="spotlight-controls">
      <button type="button" class="track-btn" id="track-prev" aria-label="Scroll spotlight left">←</button>
      <button type="button" class="track-btn" id="track-next" aria-label="Scroll spotlight right">→</button>
    </div>
  </div>
  <div class="pk-wrap">
    <div class="pk-track" id="pk-track">${projects.slice(0,6).map(projectSpotlightCard).join('')}</div>
  </div>
  <div class="pk-progress" aria-hidden="true"><div class="pk-progress-bar" id="pk-bar"></div></div>
</section>

${marqueeBand(['17 Case Studies','Command & Control','Punjab E-Auction','MPLS L2 & SD-WAN','IIoT & SCADA','S2D Data Centre','Hospital HMIS','MANET Security'],'dark-band')}

<section class="archive-sec" id="project-archive">
  ${regMarks()}
  <div class="wrap">
    <div class="section-head reveal">
      <div>
        <span class="sec-num">No. 02 — Complete Archive</span>
        <div class="kicker">Filter by discipline</div>
        <h2>ALL <span class="serif-it">seventeen</span> CASES.</h2>
      </div>
      <p>Select a discipline chip to filter, or open any case study for full scope, technical stack and delivered outcomes.</p>
    </div>
    <div class="filter-bar" role="tablist" aria-label="Filter projects by category">
      ${projectFilterGroups.map((g,i)=>{
        const count=g==='All'?projects.length:projects.filter(p=>p.group===g).length;
        return `<button type="button" class="chip${i===0?' active':''}" role="tab" aria-selected="${i===0}" data-filter="${g}">${g} <b>${count}</b></button>`;
      }).join('')}
    </div>
    <div class="projects-masonry" id="projects-masonry">
      ${projects.map(projectCardArchive).join('')}
    </div>
  </div>
</section>

<section class="index-sec" id="project-index">
  <div class="wrap">
    <div class="section-head reveal">
      <div>
        <span class="sec-num">No. 03 — Quick Index</span>
        <div class="kicker">Expandable dossier</div>
        <h2>SCAN <span class="serif-it">every</span> RECORD.</h2>
      </div>
      <p>Expand any row for an inline technical summary or launch the full-screen case study reader.</p>
    </div>
    <div id="svc-list">
      ${projects.map(p=>`<div class="svc-row reveal" data-svc="${p.id}">
        <button type="button" class="svc-head" aria-expanded="false" data-preview="assets/${p.image}" data-preview-label="CASE ${p.num} · ${p.impact}">
          <span class="svc-idx">${p.num}</span>
          <span class="svc-title">${p.title}</span>
          <span class="svc-meta">${p.org} · ${p.date}</span>
          <span class="svc-plus" aria-hidden="true">+</span>
        </button>
        <div class="svc-body">
          <p><strong>${p.category}</strong> — ${p.overview}</p>
          <ul>${p.scope.map(s=>`<li>${s}</li>`).join('')}</ul>
          <p><strong>Outcome:</strong> ${p.outcome}</p>
          <div class="svc-actions">
            <button type="button" class="btn primary" data-open-lb="${p.id}">Open Full Case Study</button>
            <div class="tags" style="margin-top:0">${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
          </div>
        </div>
      </div>`).join('')}
    </div>
  </div>
</section>
</main>`;

const credentials=()=>`<main id="main">
<section class="page-hero">
  ${regMarks()}
  <div class="wrap">
    <span class="sec-num">Capabilities &amp; Qualifications</span>
    <div class="kicker">Education &amp; technical capabilities</div>
    <h1>KNOWLEDGE<br><span class="serif-it">in practice.</span></h1>
    <p>Academic research, hands-on engineering and delivery experience across core IT domains.</p>
  </div>
</section>
<section class="wrap section">
  <div class="section-head reveal"><div><span class="sec-num">No. 01 — Technical Stack</span><div class="kicker">Technical skills</div><h2>MY <span class="serif-it">toolkit.</span></h2></div></div>
  <div class="skill-list">${groups.map(([name,skills])=>`<article class="skill-box reveal"><h3>${name}</h3><p>${skills}</p></article>`).join('')}</div>
</section>
<section class="section section-alt">
  <div class="wrap credentials">
    <div>
      <div class="section-head"><div><span class="sec-num">No. 02 — Education</span><div class="kicker">Education</div><h2 style="font-size:clamp(2.6rem,4vw,3.9rem)">ACADEMIC<br><span class="serif-it">foundation.</span></h2></div></div>
      <div class="credential-list">${education.map(e=>`<article class="credential reveal"><span class="category">${e.date}</span><h3>${e.title}</h3><p>${e.org}</p><p><strong>${e.details}</strong></p><p>${e.desc}</p><a class="work-link" href="${e.url}" target="_blank" rel="noopener">Institution website ↗</a></article>`).join('')}</div>
    </div>
    <div>
      <div class="section-head"><div><span class="sec-num">No. 03 — Recognition</span><div class="kicker">Recognition</div><h2 style="font-size:clamp(2.6rem,4vw,3.9rem)">AWARDS &amp;<br><span class="serif-it">honours.</span></h2></div></div>
      <div class="credential-list">${awards.map(([y,t,d])=>`<article class="credential reveal"><span class="category">${y}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
    </div>
  </div>
</section>
<section class="wrap section">
  <div class="section-head"><div><span class="sec-num">No. 04 — Languages &amp; Profile</span><div class="kicker">Communication</div><h2>BEYOND <span class="serif-it">code.</span></h2></div></div>
  <div class="skill-list">
    <div class="skill-box"><h3>English</h3><p>Listening C1 · Reading B2 · Spoken interaction C1 · Spoken production B2 · Writing C1</p></div>
    <div class="skill-box"><h3>Urdu &amp; Punjabi</h3><p>Native / mother tongues</p></div>
    <div class="skill-box"><h3>Driving licence</h3><p>Categories A2 and B (as listed in Europass)</p></div>
    <div class="skill-box"><h3>Interests</h3><p>Hiking, adventure travel, nature, practical technology challenges, testing ideas and improving existing systems.</p></div>
  </div>
</section>
</main>`;

const printResume=()=>`<main id="main" class="wrap printable-resume">
<section class="resume-top"><div><div class="kicker">Professional résumé</div><h1>DANISH <span class="accent">NAVEED</span></h1><p class="resume-role">Project Manager IT · Enterprise Infrastructure · Digital Transformation</p><p>Lahore, Pakistan · <a href="mailto:danishnaveedism@gmail.com">danishnaveedism@gmail.com</a> · <a href="https://www.linkedin.com/in/danishnaveedism">LinkedIn</a></p></div><div class="buttons no-print"><button class="btn primary" id="print-btn">Print / Save as PDF</button></div></section>
<section class="resume-section"><h2>Professional summary</h2><p>IT leader with 10.5+ years of experience in enterprise networking, security, systems engineering, digital transformation, analytics and technical project management. Master of Computer Sciences in Information System Security from PIEAS, with award-winning research in MANET security.</p></section>
<section class="resume-section"><h2>Professional experience</h2>${roles.map(r=>`<article class="resume-job"><h3>${r.title} <span>${r.period}</span></h3><p>${r.org} · ${r.location}</p><ul>${r.bullets.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('')}</section>
<section class="resume-section"><h2>Technical skills</h2>${groups.map(([a,b])=>`<p><b>${a}:</b> ${b}</p>`).join('')}</section>
<section class="resume-section"><h2>Education</h2>${education.map(e=>`<p><b>${e.title}</b> — ${e.org} (${e.date}) · ${e.details}</p>`).join('')}</section>
<section class="resume-section"><h2>Selected projects &amp; recognition</h2><ul><li>Command and Control Centre, MPLS, IIoT and GIS, and public-water e-auction programme (Aquaculture Malls Punjab)</li><li>Hospital management systems, 48-camera surveillance, and custom diary and dispatch management system (THQ Hospital Shorkot)</li><li>Certificate of Excellent Thesis, PIEAS (2016); merit-based scholarship (2014–2016)</li><li>Certificate of Appreciation, RED COVID Vaccination Campaign (2021)</li><li>Innovative Competition of Engineering: first place in Software (2012); third place in Software (2013)</li></ul></section>
<section class="resume-section"><h2>Additional project portfolio</h2><ul>${projects.map(p=>`<li><b>${p.title}</b> — ${p.org} (${p.date})</li>`).join('')}</ul></section>
<section class="resume-section"><h2>Languages</h2><p>English: Listening C1, Reading B2, Interaction C1, Production B2, Writing C1. Urdu and Punjabi: native.</p></section>
</main>`;

/* Routing, Smooth Scroll & Lightbox */
const views={index:home,experience,projects:projectPage,credentials,resume:printResume};
const app=document.querySelector('#app');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
let lastRoute=location.hash;
let revealObserver=null, scrollFrame=0, scrollTarget=0, scrollCurrent=0, scrollTime=0, scrolling=false;
let activeLbId='', lastFocusBeforeLb=null, lastScrollY=0, scrollVel=0;

if(!document.querySelector('.grain')){
  const g=document.createElement('div');g.className='grain';g.setAttribute('aria-hidden','true');document.body.prepend(g);
}

const lb=document.createElement('div');
lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Project case study');
lb.innerHTML=`${regMarks()}<div class="lb-shell"><div class="lb-bar"><span class="lb-count" id="lb-count"></span><button type="button" class="lb-close" id="lb-close" aria-label="Close case study">Close ✕</button></div><div id="lb-body"></div></div>`;
document.body.append(lb);

const rowPreview=document.createElement('div');
rowPreview.className='row-preview';rowPreview.setAttribute('aria-hidden','true');
rowPreview.innerHTML='<img src="assets/server.jpg" alt=""><span></span>';
document.body.append(rowPreview);

const scrollLimit=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
function cancelScroll(){if(scrollFrame)cancelAnimationFrame(scrollFrame);scrollFrame=0;scrolling=false;scrollTarget=scrollY;scrollCurrent=scrollY;}
function scrollTick(now){
  const dt=Math.min(36,Math.max(1,now-scrollTime||16));scrollTime=now;
  scrollTarget=clamp(scrollTarget,0,scrollLimit());
  scrollCurrent+=(scrollTarget-scrollCurrent)*(1-Math.exp(-dt/95));
  if(Math.abs(scrollTarget-scrollCurrent)<.7){window.scrollTo(0,scrollTarget);scrolling=false;scrollFrame=0;return;}
  window.scrollTo(0,scrollCurrent);scrollFrame=requestAnimationFrame(scrollTick);
}
function glideTo(y){
  y=clamp(y,0,scrollLimit());
  if(reduce.matches){cancelScroll();window.scrollTo(0,y);return;}
  if(!scrolling){scrollCurrent=scrollY;scrollTime=performance.now();scrolling=true;scrollFrame=requestAnimationFrame(scrollTick);}
  scrollTarget=y;
}
function goToElement(el){if(!el)return;const hdr=document.querySelector('.header');glideTo(el.getBoundingClientRect().top+scrollY-(hdr?.offsetHeight||0)-16);}
function scrollableAncestor(target,dy){for(let el=target instanceof Element?target:null;el&&el!==document.body;el=el.parentElement){const st=getComputedStyle(el);if(/auto|scroll/.test(st.overflowY)&&el.scrollHeight>el.clientHeight+2&&((dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-2)||(dy<0&&el.scrollTop>2)))return true;}return false;}

window.addEventListener('wheel',e=>{
  if(lb.classList.contains('open')||!fine.matches||reduce.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||scrollableAncestor(e.target,e.deltaY))return;
  if(e.deltaMode===0&&Math.abs(e.deltaY)<36){cancelScroll();return;}
  let delta=e.deltaY*(e.deltaMode===1?24:e.deltaMode===2?innerHeight:1);
  if(!delta)return;e.preventDefault();
  if(scrolling&&Math.sign(scrollTarget-scrollY)!==Math.sign(delta))scrollTarget=scrollY;
  glideTo((scrolling?scrollTarget:scrollY)+delta*.85);
},{passive:false});
['touchstart','pointerdown','keydown'].forEach(name=>window.addEventListener(name,()=>cancelScroll(),{passive:true}));

function updateScrollUI(){
  const lim=scrollLimit();
  const bar=document.querySelector('#progress');
  if(bar)bar.style.transform='scaleX('+(lim?clamp(scrollY/lim,0,1):0)+')';
  const hdr=document.querySelector('#site-header');
  if(hdr)hdr.classList.toggle('scrolled',scrollY>36);
  const fab=document.querySelector('#fab');
  if(fab){
    const c=document.querySelector('#contact');
    const nearEnd=c&&c.getBoundingClientRect().top<innerHeight-40;
    fab.classList.toggle('visible',scrollY>420&&!nearEnd&&!lb.classList.contains('open'));
  }
  if(!reduce.matches){
    const dy=scrollY-lastScrollY;lastScrollY=scrollY;
    scrollVel=clamp(dy*0.28,-10,10);
    document.querySelectorAll('.marquee-inner').forEach(m=>{m.style.transform=`skewX(${(-scrollVel).toFixed(2)}deg)`;});
    clearTimeout(updateScrollUI.velTimer);
    updateScrollUI.velTimer=setTimeout(()=>{document.querySelectorAll('.marquee-inner').forEach(m=>{m.style.transform='skewX(0deg)';});},140);
  }
}
window.addEventListener('scroll',updateScrollUI,{passive:true});
window.addEventListener('resize',updateScrollUI);

function initReveals(){
  revealObserver?.disconnect();
  document.querySelectorAll('.reveal').forEach(el=>el.classList.remove('motion-ready','seen'));
  if(reduce.matches||!('IntersectionObserver' in window))return;
  revealObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revealObserver.unobserve(e.target);}});},{threshold:.04,rootMargin:'0px 0px 24px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight-8){el.classList.add('seen');}else{el.classList.add('motion-ready');revealObserver.observe(el);}});
}

function readRoute(){
  const hash=location.hash;
  if(hash.startsWith('#/')){const [p,id]=hash.slice(2).split('/');return {page:views[p]?p:'index',id:id||''};}
  const p=new URLSearchParams(location.search).get('page')||document.body.dataset.initialPage||document.body.dataset.page||'index';
  return {page:views[p]?p:'index',id:p==='projects'?hash.slice(1):''};
}

function setRoute(p,id){
  const hash='#/'+p+(id?'/'+id:'');
  if(location.hash===hash)return;
  try{history.pushState({page:p,id},'',hash);lastRoute=hash;}catch(e){location.hash=hash;}
}

function toggleMenu(forceOpen){
  const btn=document.querySelector('.menu-toggle');
  const drawer=document.querySelector('#mmenu');
  if(!btn||!drawer)return;
  const open=typeof forceOpen==='boolean'?forceOpen:btn.getAttribute('aria-expanded')!=='true';
  btn.setAttribute('aria-expanded',String(open));
  btn.setAttribute('aria-label',open?'Close navigation menu':'Toggle navigation menu');
  drawer.classList.toggle('open',open);
  drawer.setAttribute('aria-hidden',String(!open));
  document.body.classList.toggle('intro-lock',open);
}

function openLightbox(id){
  const idx=projects.findIndex(p=>p.id===id);
  if(idx<0)return;
  const p=projects[idx];
  activeLbId=p.id;
  if(!lb.classList.contains('open'))lastFocusBeforeLb=document.activeElement;
  document.querySelector('#lb-count').textContent=`CASE ${p.num} / ${String(projects.length).padStart(2,'0')} · ${p.category}`;
  const prev=idx>0?projects[idx-1]:null;
  const next=idx<projects.length-1?projects[idx+1]:null;
  document.querySelector('#lb-body').innerHTML=`<div class="lb-grid">
    <div class="lb-visual">
      <div class="lb-frame"><img src="assets/${p.image}" style="object-position:${p.focal}" alt="Illustrative imagery for ${p.title}"><small>Concept imagery · ${p.impact}</small></div>
      <div class="tags" style="margin-top:18px">${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    </div>
    <div class="lb-details">
      <div class="kicker">${p.category}</div>
      <h2>${p.title}</h2>
      <div class="lb-meta"><span>${p.org}</span><span>·</span><span>${p.date}</span></div>
      <p class="lb-lead">${p.overview}</p>
      <div class="lb-sec"><h3>Scope &amp; responsibilities</h3><ul>${p.scope.map(s=>`<li>${s}</li>`).join('')}</ul></div>
      <div class="lb-sec"><h3>Outcome</h3><p>${p.outcome}</p></div>
      <div class="lb-nav">
        ${prev?`<button type="button" class="btn light" data-lb-switch="${prev.id}">← ${prev.num}. ${prev.title}</button>`:'<span></span>'}
        ${next?`<button type="button" class="btn primary" data-lb-switch="${next.id}">${next.num}. ${next.title} →</button>`:''}
      </div>
    </div>
  </div>`;
  lb.classList.add('open');
  lb.scrollTop=0;
  document.body.classList.add('intro-lock');
  rowPreview.classList.remove('visible');
  cursor.classList.remove('viewing','hovering','pressing');
  cursor.classList.add('on-dark');
  document.querySelector('#lb-close')?.focus({preventScroll:true});
}

function closeLightbox(){
  if(!lb.classList.contains('open'))return;
  lb.classList.remove('open');
  activeLbId='';
  document.body.classList.remove('intro-lock');
  updateScrollUI();
  if(cursorLive)pointerMode(document.elementFromPoint(mx,my));
  if(lastFocusBeforeLb instanceof HTMLElement)lastFocusBeforeLb.focus({preventScroll:true});
}

function setupProjectsPageInteractions(){
  const track=document.querySelector('#pk-track');
  const bar=document.querySelector('#pk-bar');
  const prevBtn=document.querySelector('#track-prev');
  const nextBtn=document.querySelector('#track-next');
  if(track&&bar){
    const syncBar=()=>{
      const max=Math.max(1,track.scrollWidth-track.clientWidth);
      const ratio=track.clientWidth/Math.max(track.clientWidth,track.scrollWidth);
      bar.style.width=Math.max(18,ratio*100)+'%';
      bar.style.transform=`translateX(${(track.scrollLeft/max)*((100/Math.max(18,ratio*100))-1)*100}%)`;
    };
    track.addEventListener('scroll',syncBar,{passive:true});
    syncBar();
    prevBtn?.addEventListener('click',()=>track.scrollBy({left:-360,behavior:reduce.matches?'auto':'smooth'}));
    nextBtn?.addEventListener('click',()=>track.scrollBy({left:360,behavior:reduce.matches?'auto':'smooth'}));
  }
  if(fine.matches&&!reduce.matches){
    document.querySelectorAll('.pkg-poster').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const r=card.getBoundingClientRect();
        const rx=(((e.clientY-r.top)/r.height)-.5)*-9;
        const ry=(((e.clientX-r.left)/r.width)-.5)*9;
        card.style.transform=`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate(-3px,-3px)`;
      });
      card.addEventListener('pointerleave',()=>{card.style.transform='';});
    });
  }
}

function filterProjects(group){
  document.querySelectorAll('.chip').forEach(ch=>{
    const on=ch.dataset.filter===group;
    ch.classList.toggle('active',on);
    ch.setAttribute('aria-selected',String(on));
  });
  let visibleIdx=0;
  document.querySelectorAll('.proj-card').forEach(card=>{
    const match=group==='All'||card.dataset.group===group;
    card.classList.toggle('is-hidden',!match);
    if(match){
      card.classList.add('seen');
      card.classList.toggle('offset-col',visibleIdx%3===1);
      visibleIdx++;
    }
  });
  updateScrollUI();
}

function renderPage(p,id='',opts={}){
  if(!views[p])p='index';
  cancelScroll();
  closeLightbox();
  toggleMenu(false);
  if(page===p&&p==='projects'&&document.querySelector('#projects-masonry')&&id&&!opts.force){
    openLightbox(id);
    return;
  }
  page=p;document.body.dataset.page=p;
  document.title=(p==='index'?'Danish Naveed | IT Leadership Portfolio':({experience:'Experience',projects:'Project Portfolio',credentials:'Skills & Education',resume:'Printable Résumé'}[p]+' | Danish Naveed'));
  app.innerHTML=header()+views[p]()+contact();
  window.scrollTo(0,0);
  initReveals();updateScrollUI();refreshMediaMotion();
  if(p==='projects'){
    setupProjectsPageInteractions();
    if(id)openLightbox(id);
  }
  if(!reduce.matches){
    const main=app.querySelector('main');
    main?.classList.add('page-enter');
  }
}

function go(p,id='',opts={}){setRoute(p,id);renderPage(p,id,opts);}

app.addEventListener('click',e=>{
  const lbTrigger=e.target.closest('[data-open-lb]');
  if(lbTrigger){
    e.preventDefault();
    const id=lbTrigger.dataset.openLb;
    if(page==='projects')setRoute('projects',id);
    openLightbox(id);
    return;
  }
  const filterBtn=e.target.closest('.chip');
  if(filterBtn){filterProjects(filterBtn.dataset.filter);return;}
  const svcHead=e.target.closest('.svc-head');
  if(svcHead){
    rowPreview.classList.remove('visible');
    const row=svcHead.closest('.svc-row');
    const willOpen=!row.classList.contains('open');
    row.classList.toggle('open',willOpen);
    svcHead.setAttribute('aria-expanded',String(willOpen));
    return;
  }
  const button=e.target.closest('button');
  if(button){
    if(button.matches('.menu-toggle')){toggleMenu();return;}
    if(button.id==='print-btn'){window.print();return;}
    if(button.id==='to-top'){glideTo(0);return;}
  }
  const a=e.target.closest('a');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  const href=a.getAttribute('href');if(!href)return;
  if(href==='#contact'||href==='#main'){e.preventDefault();toggleMenu(false);goToElement(document.getElementById(href.slice(1)));return;}
  const internal=href.match(/^(?:\?page=|)(index|experience|projects|credentials|resume)(?:\.html)?(?:#([^#]+))?$/);
  if(internal){e.preventDefault();toggleMenu(false);go(internal[1],internal[2]||'',{jump:!!internal[2]});}
});

lb.addEventListener('click',e=>{
  if(e.target===lb||e.target.closest('#lb-close')){closeLightbox();if(page==='projects')setRoute('projects','');return;}
  const sw=e.target.closest('[data-lb-switch]');
  if(sw){const id=sw.dataset.lbSwitch;if(page==='projects')setRoute('projects',id);openLightbox(id);}
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(welcome){finishWelcome(true);return;}
    if(lb.classList.contains('open')){closeLightbox();if(page==='projects')setRoute('projects','');return;}
    if(document.querySelector('#mmenu.open'))toggleMenu(false);
  }
  if(lb.classList.contains('open')){
    const idx=projects.findIndex(p=>p.id===activeLbId);
    if(e.key==='ArrowLeft'&&idx>0){const id=projects[idx-1].id;if(page==='projects')setRoute('projects',id);openLightbox(id);}
    if(e.key==='ArrowRight'&&idx>=0&&idx<projects.length-1){const id=projects[idx+1].id;if(page==='projects')setRoute('projects',id);openLightbox(id);}
  }
});

document.querySelector('.skip')?.addEventListener('click',e=>{e.preventDefault();goToElement(document.querySelector('main'));});

/* Floating Preview on Interactive Rows + Media Parallax + Hero Pointer Shadow */
let mediaFrame=0, mediaTargets=[], mediaPointer={x:0,y:0,active:false};
const mediaState=new WeakMap();
function refreshMediaMotion(){
  mediaTargets=Array.from(document.querySelectorAll('.hero-photo,.edit-frame img,[data-depth]'));
  if(reduce.matches){mediaTargets.forEach(el=>{el.style.removeProperty('--media-x');el.style.removeProperty('--media-y');el.style.removeProperty('--media-zoom');el.style.transform='';});return;}
  requestMediaFrame();
}
function requestMediaFrame(){if(!mediaFrame&&!reduce.matches&&!document.hidden)mediaFrame=requestAnimationFrame(updateMediaMotion);}
function updateMediaMotion(){
  mediaFrame=0;if(reduce.matches||document.hidden)return;
  let moving=false;
  const vh=innerHeight;
  const heroH1=document.querySelector('.hero h1');
  if(heroH1&&mediaPointer.active&&fine.matches){
    const nx=(mediaPointer.x/Math.max(1,innerWidth)-.5)*2;
    const ny=(mediaPointer.y/Math.max(1,innerHeight)-.5)*2;
    heroH1.style.setProperty('--mx',(0.045+nx*0.025).toFixed(4)+'em');
    heroH1.style.setProperty('--my',(0.035+ny*0.025).toFixed(4)+'em');
  }
  for(const el of mediaTargets){
    if(!el.isConnected)continue;
    if(el.hasAttribute('data-depth')){
      const d=parseFloat(el.getAttribute('data-depth'))||0.15;
      const nx=mediaPointer.active&&fine.matches?(mediaPointer.x/Math.max(1,innerWidth)-.5)*36*d:0;
      const ny=mediaPointer.active&&fine.matches?(mediaPointer.y/Math.max(1,innerHeight)-.5)*36*d:0;
      const state=mediaState.get(el)||{x:0,y:0};
      state.x+=(nx-state.x)*.1;state.y+=(ny-state.y)*.1;
      if(Math.abs(nx-state.x)>.08||Math.abs(ny-state.y)>.08)moving=true;
      el.style.transform=`translate3d(${state.x.toFixed(2)}px,${state.y.toFixed(2)}px,0)`;
      mediaState.set(el,state);
      continue;
    }
    const rect=el.getBoundingClientRect();
    if(rect.bottom<-160||rect.top>vh+160)continue;
    const position=clamp((vh/2-(rect.top+rect.height/2))/(vh*.75+rect.height*.25),-1,1);
    if(el.classList.contains('hero-photo')){
      const state=mediaState.get(el)||{x:0,y:0,zoom:1.09};
      const within=mediaPointer.active&&fine.matches&&mediaPointer.x>=rect.left&&mediaPointer.x<=rect.right&&mediaPointer.y>=rect.top&&mediaPointer.y<=rect.bottom;
      const dx=within?clamp((mediaPointer.x-(rect.left+rect.width/2))/(rect.width/2||1),-1,1):0;
      const dy=within?clamp((mediaPointer.y-(rect.top+rect.height/2))/(rect.height/2||1),-1,1):0;
      const tx=dx*16, ty=clamp(position*24+dy*13,-32,32), tz=within?1.14:1.09;
      state.x+=(tx-state.x)*.12;state.y+=(ty-state.y)*.12;state.zoom+=(tz-state.zoom)*.1;
      if(Math.abs(tx-state.x)>.12||Math.abs(ty-state.y)>.12||Math.abs(tz-state.zoom)>.001)moving=true;
      el.style.setProperty('--media-x',state.x.toFixed(2)+'px');
      el.style.setProperty('--media-y',state.y.toFixed(2)+'px');
      el.style.setProperty('--media-zoom',state.zoom.toFixed(4));
      mediaState.set(el,state);
    }else{
      el.style.transform=`translate3d(0,${(position*18).toFixed(2)}px,0)`;
    }
  }
  if(moving)requestMediaFrame();
}

window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!fine.matches)return;
  mediaPointer={x:e.clientX,y:e.clientY,active:true};
  requestMediaFrame();
  const prevTarget=e.target instanceof Element?e.target.closest('[data-preview]'):null;
  if(prevTarget&&!reduce.matches&&!prevTarget.closest('.svc-row.open')&&!lb.classList.contains('open')){
    const img=rowPreview.querySelector('img'),lbl=rowPreview.querySelector('span');
    const src=prevTarget.getAttribute('data-preview');
    if(img.getAttribute('src')!==src)img.setAttribute('src',src);
    lbl.textContent=prevTarget.getAttribute('data-preview-label')||'';
    const px=clamp(e.clientX+26,16,innerWidth-230);
    const py=clamp(e.clientY-120,16,innerHeight-290);
    rowPreview.style.setProperty('--px',px+'px');
    rowPreview.style.setProperty('--py',py+'px');
    rowPreview.classList.add('visible');
  }else{
    rowPreview.classList.remove('visible');
  }
},{passive:true});
function resetMediaPointer(){mediaPointer.active=false;rowPreview.classList.remove('visible');requestMediaFrame();}
document.addEventListener('pointerleave',resetMediaPointer);
window.addEventListener('blur',resetMediaPointer);
window.addEventListener('scroll',()=>{requestMediaFrame();rowPreview.classList.remove('visible');},{passive:true});
window.addEventListener('resize',refreshMediaMotion,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshMediaMotion();});

/* Two-stage Crimson Preloader */
let welcome=null,welcomeTimer=0,pctTimer=0;
function startWelcome(){
  let seen=false;
  try{seen=sessionStorage.getItem('dn-intro')==='1';}catch(e){}
  if(seen||reduce.matches||document.body.dataset.page!=='index'||welcome)return;
  try{sessionStorage.setItem('dn-intro','1');}catch(e){}
  welcome=document.createElement('div');
  welcome.className='welcome';
  welcome.setAttribute('role','dialog');welcome.setAttribute('aria-modal','true');welcome.setAttribute('aria-label','Welcome to Danish Naveed portfolio');
  welcome.innerHTML=`${regMarks()}<div class="welcome-curtain"></div><div class="welcome-surface"><div class="welcome-lockup"><div class="welcome-kicker">IT Leadership Portfolio · 2026</div><div class="welcome-name"><span>DANISH</span><span>NAVEED.</span></div><div class="welcome-bar"><span class="welcome-role">Project Manager IT · Enterprise ICT</span><span class="welcome-pct" id="welcome-pct">00</span></div></div><button type="button" class="welcome-skip" aria-label="Skip welcome animation">Skip intro</button></div>`;
  document.body.append(welcome);
  app.inert=true;document.body.classList.add('intro-active','intro-lock');
  const skip=welcome.querySelector('.welcome-skip');skip.addEventListener('click',()=>finishWelcome(true));
  skip.focus({preventScroll:true});
  let val=0;const pctEl=welcome.querySelector('#welcome-pct');
  pctTimer=window.setInterval(()=>{val=Math.min(100,val+Math.ceil((100-val)*0.22+2));if(pctEl)pctEl.textContent=String(val).padStart(2,'0');if(val>=100)clearInterval(pctTimer);},42);
  welcomeTimer=window.setTimeout(()=>finishWelcome(),1350);
}
function finishWelcome(immediate=false){
  if(!welcome)return;
  clearTimeout(welcomeTimer);clearInterval(pctTimer);
  const panel=welcome;
  function remove(){if(welcome!==panel)return;panel.remove();welcome=null;app.inert=false;document.body.classList.remove('intro-lock','intro-active');refreshMediaMotion();}
  if(immediate||reduce.matches){remove();return;}
  if(panel.classList.contains('wiping')||panel.classList.contains('leaving'))return;
  panel.classList.add('wiping');
  welcomeTimer=window.setTimeout(()=>{
    document.body.classList.remove('intro-active');
    const main=app.querySelector('main');main?.classList.remove('page-enter');
    if(main){void main.offsetWidth;main.classList.add('page-enter');}
    panel.classList.add('leaving');
    welcomeTimer=window.setTimeout(remove,640);
  },540);
}

document.body.dataset.initialPage=document.body.dataset.page;
const initial=readRoute();renderPage(initial.page,initial.id,{force:true});if(initial.page==='index'&&!initial.id)startWelcome();
function readHistory(){if(location.hash===lastRoute)return;lastRoute=location.hash;const r=readRoute();renderPage(r.page,r.id,{jump:false});}
window.addEventListener('popstate',readHistory);window.addEventListener('hashchange',readHistory);
reduce.addEventListener?.('change',()=>{cancelScroll();initReveals();refreshMediaMotion();if(reduce.matches&&welcome)finishWelcome(true);});

/* Dual-lag Custom Cursor with VIEW CASE big red pill */
const cursor=document.createElement('div');cursor.className='cursor-system';cursor.setAttribute('aria-hidden','true');
cursor.innerHTML='<span class="cursor-ring"><span class="cursor-hint">VIEW</span></span><span class="cursor-dot"></span>';
document.body.append(cursor);
const ring=cursor.querySelector('.cursor-ring'),dot=cursor.querySelector('.cursor-dot'),hint=cursor.querySelector('.cursor-hint');
let mx=0,my=0,rx=0,ry=0,cursorRaf=0,cursorLive=false;
function requestCursorFrame(){if(!cursorRaf&&cursorLive)cursorRaf=requestAnimationFrame(cursorFrame);}
function cursorFrame(){
  cursorRaf=0;if(!cursorLive)return;
  const k=reduce.matches?1:.18;
  rx+=(mx-rx)*k;ry+=(my-ry)*k;
  if(Math.abs(mx-rx)<.12)rx=mx;if(Math.abs(my-ry)<.12)ry=my;
  ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
  if(rx!==mx||ry!==my)requestCursorFrame();
}
function hideCursor(){cursorLive=false;document.documentElement.classList.remove('cursor-active');cursor.classList.remove('visible','pressing','hovering','on-dark','viewing');if(cursorRaf){cancelAnimationFrame(cursorRaf);cursorRaf=0;}}
function pointerMode(target){
  const big=target?.closest('[data-cursor]');
  const link=target?.closest('a,button,[role=tab],.chip,.svc-head');
  const dark=!!target?.closest('.dark,.metrics,.hero-photo,.archive-sec,.lb,.mmenu,.marquee.dark-band');
  cursor.classList.toggle('viewing',!!big);
  if(big&&hint)hint.textContent=big.getAttribute('data-cursor')||'VIEW';
  cursor.classList.toggle('hovering',!!link&&!big);
  cursor.classList.toggle('on-dark',dark);
}
window.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!fine.matches){hideCursor();return;}
  mx=e.clientX;my=e.clientY;
  const target=e.target instanceof Element?e.target:null;
  if(target?.closest('input,textarea,select,[contenteditable=true],iframe')){hideCursor();return;}
  if(!cursorLive){cursorLive=true;rx=mx;ry=my;ring.style.transform='translate3d('+mx+'px,'+my+'px,0)';cursor.classList.add('visible');document.documentElement.classList.add('cursor-active');}
  dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
  pointerMode(target);requestCursorFrame();
},{passive:true});
window.addEventListener('pointerdown',e=>{rowPreview.classList.remove('visible');if(e.pointerType==='mouse'&&cursorLive)cursor.classList.add('pressing');},{passive:true});
window.addEventListener('pointerup',()=>cursor.classList.remove('pressing'),{passive:true});
window.addEventListener('pointercancel',hideCursor);document.addEventListener('pointerleave',hideCursor);
window.addEventListener('blur',hideCursor);window.addEventListener('keydown',hideCursor);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hideCursor();});
fine.addEventListener?.('change',e=>{if(!e.matches)hideCursor();});
