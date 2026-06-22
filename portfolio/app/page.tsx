'use client'

import { motion } from "framer-motion";
import { SiMysql, SiPython } from "react-icons/si";
import { FaLinkedin, FaEnvelope, FaFileExcel } from "react-icons/fa";
import { BiLogoMicrosoft } from "react-icons/bi";
import { FaUsers, FaClipboardList } from "react-icons/fa";
import { MdAnalytics } from "react-icons/md";
import { useState } from "react";




export default function Home() {
  const [showPowerBISkills, setShowPowerBISkills] = useState(false);

  return (
   <main className="relative bg-black text-white min-h-screen px-6 overflow-hidden">

{/* GRID BACKGROUND */}
<div className="absolute inset-0 
  bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),
      linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
  bg-[size:60px_60px] z-0" />
<div className="relative z-0 w-300 h-90 mx-auto mt-4 mb-4">

  {/* Blur background */}
  <div className="absolute inset-0 rounded-full 
                  bg-[] blur-xl opacity-100 scale- z-0" />

  {/* Image */}
  <motion.img
    src="/Photo_2.png"
    alt="Profile"
    initial={{ opacity: 0, scale: 0.9, y: -100 }}
    animate={{ opacity: 1, scale: 1, y: 10 }}
    transition={{ duration: 0.6 }}
    className="relative w-full h-full object-cover z-0 pointer-events-none"
  />
</div>
      {/* HERO */}
      <section className="relative z-30 text-center pt-9 pb-8">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl font-bold"
        >
          Shubham Nandurkar
        </motion.h1>
        <p className="mt-1 text-xl text-gray-10">
          Data Analyst | Power BI | SQL | Python | Advanced Excel | Data Automation
        </p>

        <p className="mt-2 text-gray-400">
          Turning Data into Business Value
        </p>

        {/* BUTTONS */}
        <div className="relative z-30 mt-6 flex justify-center gap-4 flex-wrap">
      
	{/* LinkedIn */}
	<a
	href="https://www.linkedin.com/in/shubham-k-nandurkar-9a8b04271/"
	target="_blank"
	rel="noopener noreferrer"
	className="group relative inline-flex items-center gap-2 bg-blue-600 px-5 py-2 rounded-lg overflow-hidden shadow-md hover:bg-blue-500 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 transition-all duration-300"
	>
	<FaLinkedin className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
	<span className="relative">LinkedIn</span>
	</a>
          {/* Email */}
          <a
            href="mailto:nandurkar41@gmail.com"
            className="group inline-flex items-center gap-2 bg-green-600 px-5 py-2 rounded-lg shadow-md hover:bg-green-500 hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 transition-all duration-300"
          >
            <FaEnvelope className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            Email
          </a>

          {/* Resume */}
          <a
            href="/Shubham_Nandurkar_Resume_0626.pdf"
			target = "_blank"
			rel = "noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-purple-600 px-5 py-2 rounded-lg shadow-md hover:bg-purple-500 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 transition-all duration-300"
          >
            <span className="transition-transform duration-300 group-hover:scale-110">📄</span> Resume
          </a>

        </div>
      </section>

     {/*About Me*/}
<section className="max-w-6xl mx-auto py-16">
  <h2 className="text-4xl font-bold mb-5">
    <span className="text-yellow-400">01.</span> About Me </h2>
        <p className="text-gray-400 leading-relaxed">
        Data Analyst with 4.5+ years of experience in Business Intelligence, Data Analytics, and Reporting, specializing in Power BI, SQL, ETL processes, and data visualization. Experienced in transforming complex datasets into meaningful insights through interactive dashboards, automated reporting solutions, and data-driven strategies. Proven ability to collaborate with cross-functional teams, gather business requirements, and deliver scalable analytics solutions that improve operational efficiency and support strategic decision-making. Skilled in data modeling, query optimization, KPI tracking, and performance analysis, with a strong focus on delivering accurate, actionable insights that drive business growth and enhance organizational performance. Passionate about leveraging data to solve business challenges, identify opportunities, and create measurable value through analytics and technology.</p>
      </section>


{/* SKILLS & TECHNOLOGIES */}
<section className="max-w-6xl mx-auto py-5">
  <h2 className="text-4xl font-bold mb-10">
    <span className="text-yellow-400">02.</span> Skills & Technologies
  </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
{/* Power BI */}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-2 mb-3">
      <BiLogoMicrosoft className="text-yellow-400 text-2xl" />

      <span className="font-semibold">Power BI</span>
    </div>
    {/* ALWAYS VISIBLE SUB SKILLS */}
    <ul className="text-sm text-gray-100 space-y-0">
      <li className="border-l-3 border-gray-200 pl-3">Dashboard Development</li>
      <li className="border-l-3 border-gray-200 pl-3">DAX Calculations</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Modeling</li>
      <li className="border-l-3 border-gray-200 pl-3">Power Query (ETL)</li>
      <li className="border-l-3 border-gray-200 pl-3">Report Optimization</li>
      <li className="border-l-3 border-gray-200 pl-3">Power BI Gateways</li>
      <li className="border-l-3 border-gray-200 pl-3">Power BI Service</li>
      <li className="border-l-3 border-gray-200 pl-3">RLS (Security)</li>
      <li className="border-l-3 border-gray-200 pl-3">Drill-through</li>
      <li className="border-l-3 border-gray-200 pl-3">KPI Dashboard Design</li>
    	</ul>	
	</div>
	</motion.div>
{/* SQL */}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-3 mb-3">
    <SiMysql className="text-blue-400 text-2xl" />
      <span className="font-semibold">SQL Database </span>
    </div>
    {/* ALWAYS VISIBLE SUB SKILLS */}
    <ul className="text-sm text-gray-100 space-y-0">
      <li className="border-l-3 border-gray-200 pl-3">Database Creation</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Normalization</li>
      <li className="border-l-3 border-gray-200 pl-3">Advanced SQL Querying</li>
      <li className="border-l-3 border-gray-200 pl-3">Complex Joins (INNER, LEFT, RIGHT, FULL)</li>
      <li className="border-l-3 border-gray-200 pl-3">Common Table Expressions (CTEs)</li>
      <li className="border-l-3 border-gray-200 pl-3">Aggregate Functions and Grouping</li>
      <li className="border-l-3 border-gray-200 pl-3">Query Optimization and Performance Tuning</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Cleaning and Transformation</li>
      <li className="border-l-3 border-gray-200 pl-3">Dimensional Modeling (Star & Snowflake Schema)</li>
      <li className="border-l-3 border-gray-200 pl-3">Subqueries and Correlated Subqueries</li>
    </ul>

  </div>
</motion.div>
{/*Python*/}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-3 mb-3">
    <SiPython className="text-green-400 text-2xl" />
      <span className="font-semibold">Python</span>
    </div>
    {/* ALWAYS VISIBLE SUB SKILLS */}
    <ul className="text-sm text-gray-100 space-y-0">
      <li className="border-l-3 border-gray-200 pl-3">Pandas</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Analysis</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Cleaning & Transformation</li>
      <li className="border-l-3 border-gray-200 pl-3">ETL development</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Pipeline Automation</li>
      <li className="border-l-3 border-gray-200 pl-3">Exploratory Data Analysis (EDA)</li>
      <li className="border-l-3 border-gray-200 pl-3">Predictive Analytics</li>
      <li className="border-l-3 border-gray-200 pl-3">Machine Learning Support</li>
      <li className="border-l-3 border-gray-200 pl-3">RapidFuzz & FuzzyWuzzy</li>
      <li className="border-l-3 border-gray-200 pl-3">Excel Automation</li>
    </ul>
	</div>
  </motion.div>
  {/* Excel */}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
  className="lg:col-start-1"
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-3 mb-3">
      <FaFileExcel className="text-green-400 text-2xl" />
      <span className="font-semibold">Excel</span>
    </div>
    <ul className="text-sm text-gray-200 space-y-0">
      <li className="border-l-3 border-gray-200 pl-3">Advanced Excel</li>
      <li className="border-l-3 border-gray-200 pl-3">Pivot Tables & Pivot Charts</li>
      <li className="border-l-3 border-gray-200 pl-3">Power Query</li>
      <li className="border-l-3 border-gray-200 pl-3">What-IF Analysis</li>
      <li className="border-l-3 border-gray-200 pl-3">XLookup/Vlookup/HLookup</li>
      <li className="border-l-3 border-gray-200 pl-3">Date & Time Functions/Logical Functions</li>
      <li className="border-l-3 border-gray-200 pl-3">MIS Reporting</li>
      <li className="border-l-3 border-gray-200 pl-3">Ad hoc Reporting</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Reconciliation</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Validation & Quality Checks</li>
    </ul>
  </div>
</motion.div>

{/*Stakeholder Management*/}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-3 mb-3">
    <FaUsers className="text-purple-400 text-2xl" />
      <span className="font-semibold">Stakeholder Management</span>
    </div>
    {/* ALWAYS VISIBLE SUB SKILLS */}
    <ul className="text-sm text-gray-200 space-y-0">
      <li className="border-l-3 border-gray-200 pl-3">Requirements Gathering</li>
      <li className="border-l-3 border-gray-200 pl-3">Stakeholders Communication</li>
      <li className="border-l-3 border-gray-200 pl-3">Cross Functional Collaboration</li>
      <li className="border-l-3 border-gray-200 pl-3">Dashboard & Insights Presentation </li>
      <li className="border-l-3 border-gray-200 pl-3">Business Process Understanding</li>
      <li className="border-l-3 border-gray-200 pl-3">Data-Driven Decision support</li>
      <li className="border-l-3 border-gray-200 pl-3">User Training & Knowledge Sharing</li>
      <li className="border-l-3 border-gray-200 pl-3">Risk Assessment Discussion</li>
      <li className="border-l-3 border-gray-200 pl-3">Data Storytelling</li>
      <li className="border-l-3 border-gray-200 pl-3">Solution Design Discussions</li>
    </ul>
	</div>
  </motion.div>
	{/* Risk & Fraud Analytics */}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.97 }}
>
  <div className="bg-slate-900 p-4 rounded-lg">
    <div className="flex items-center gap-3 mb-3">
      <span className="font-semibold">Risk & Fraud Analytics</span>
    </div>
    <ul className="text-sm text-gray-200 space-y-0">
      <li className="border-l-3 pl-3">Risk-Based Policy Analysis</li>
      <li className="border-l-3 pl-3">Fraud Detection Workflows</li>
      <li className="border-l-3 pl-3">Predictive Model Output Analysis</li>
      <li className="border-l-3 pl-3">High-Risk Case Identification</li>
      <li className="border-l-3 pl-3">Fraud Pattern & Trend Analysis</li>
      <li className="border-l-3 pl-3">Risk Dashboard Development (Power BI)</li>
      <li className="border-l-3 pl-3">ETL Pipelines for ML Model</li>
      <li className="border-l-3 pl-3">Data Preparation for ML Models</li>
      <li className="border-l-3 pl-3">Investigation Support Analytics</li>
      <li className="border-l-3 pl-3">Risk Reporting & Insights Delivery</li>
    </ul>
  </div>
</motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-5">
  <h2 className="text-4xl font-bold mb-10">
    <span className="text-yellow-400">03.</span> Experience
  </h2>

        <motion.div whileHover={{ scale: 1.02 }} className="mb-8 bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">HDFC Life Insurance Co. Ltd </h3>
          <p className="text-gray-200">Data Analyst (Aug 2024 – Present)</p>

          <ul className="list-disc ml-6 mt-3 text-gray-400">
			<li>Reduced Dashboard developement time from 3 Days to 1 Day by Implementing automating data prepration and reportingg workflow using Power BI.</li>
			<li>Migrated 10+ Excel reports to Power BI dashboards, enabling real-time business insights.</li>
			<li>Improved stakeholder access to reporting from weekly static reports to real-time dashboards.</li>
            <li>Improved Monthly Reporting from 2 Days to 4 hours incluing Insights writing and Review.</li>
            <li>Improved data retrieval time from 20 min to 5 min through SQL Query Optimization.</li>
            <li>Consolidated data from 7+ Sources into a single SQL Database to Improve data accessiblity and Consistency.</li>
            <li>Improved data Validation accuracy from 70% to 96% through automated quality checks.</li>
			<li>Reduced Database Prepration Time from 7 days to 5 hours by developing automated python ETL pipelines.</li>
			<li>Conducted monthly dashboard review sessions with 10+ stakeholders, enabling faster business decision-making.</li>
			<li>Presented Monthly Business & Claims Dashboards to stakeholders and drove continuous improvements through feedback.</li>
			<li>Managed end-to-end IIB (Insurance Information Bureau) reporting, including Caution Reporting, Daily Contribution Reporting, and regulatory data submissions.</li>
          </ul>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">Bajaj Life Insurance</h3>
          <p className="text-gray-400">Deputy Manager (2022 – 2024)</p>

          <ul className="list-disc ml-6 mt-3 text-gray-400">
            <li>Developed interactive Power BI dashboards and performance reports by transforming raw and unstructured data into actionable business insights for distribution and sales teams.</li>
			<li>Gathered business requirements, analyzed problem statements, and collaborated with stakeholders to design KPI-driven dashboards supporting strategic decision-making.</li>
            <li>Built scalable Power BI data models using complex relationships, DAX calculations, and Power Query transformations, enhancing dashboard performance and usability.</li>
			<li>Performed trend analysis, cohort analysis, target vs achievement tracking, partner hiring, activation, and revenue analysis to identify business improvement opportunities.</li>
			<li>Identified a 20% gap in partner activation through a Planned vs Actual Hiring dashboard and automated Excel-based MIS reporting, reducing manual effort and improving reporting efficiency.</li>
          </ul>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-5xl mx-auto py-16">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">

          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold">Risk Analysis Dashboard</h3>
            <p className="text-gray-400 mt-2">
              Power BI dashboard to monitor high-risk insurance policies.
            </p>
            <p className="text-sm mt-2 text-blue-400">Power BI • SQL • Python</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-xl">
            <h3 className="text-xl font-semibold">Fraud Detection Pipeline</h3>
            <p className="text-gray-400 mt-2">
              Python ETL pipeline for detecting fraudulent policies.
            </p>
            <p className="text-sm mt-2 text-blue-400">Python • SQL</p>
          </motion.div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-400">📧 nandurkar41@gmail.com</p>
        <p className="text-gray-400 mt-2">📱 +91 8379071496</p>
      </section>

    </main>
  );
}

