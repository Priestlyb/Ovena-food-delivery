import React from "react";
import "./PrivacyPolicy.css";

const sections = [
  { id: "definitions", label: "1. Definitions" },
  { id: "information-we-collect", label: "2. Information We Collect" },
  { id: "lawful-basis", label: "3. Lawful Basis and Purpose of Processing" },
  { id: "data-sharing", label: "4. Disclosure and Sharing of Personal Data" },
  { id: "data-retention", label: "5. Data Retention and Account Deletion" },
  { id: "security", label: "6. Security of Your Personal Data" },
  { id: "cross-border", label: "7. Cross-Border Data Transfers" },
  { id: "your-rights", label: "8. Your Data Protection Rights" },
  { id: "children", label: "9. Children's Privacy" },
  { id: "third-party", label: "10. Third-Party Links and Services" },
  { id: "policy-changes", label: "11. Changes to This Privacy Policy" },
  { id: "contact", label: "12. Contact Us" },
];

function PrivacyPolicy() {
  return (
    <main className="PrivacyPolicy">
      <header className="PrivacyPolicy__hero">
        <div className="PrivacyPolicy__container">
          <span className="PrivacyPolicy__eyebrow">YOUR PRIVACY MATTERS</span>

          <h1>Privacy Policy</h1>

          <p className="PrivacyPolicy__intro">
            We believe your personal information deserves care, transparency,
            and protection. Here's how Ovena collects, uses, and safeguards your
            information when you use our services.
          </p>

          <div className="PrivacyPolicy__updated">
            <span className="PrivacyPolicy__updated-dot" />
            Last updated: December 10, 2026
          </div>
        </div>
      </header>

      <div className="PrivacyPolicy__container PrivacyPolicy__layout">
        <aside className="PrivacyPolicy__sidebar">
          <div className="PrivacyPolicy__toc">
            <h2>On this page</h2>

            <nav aria-label="Privacy Policy sections">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article className="PrivacyPolicy__content">
          <div className="PrivacyPolicy__notice">
            <p>
              Ovena Logistics ("Ovena", "we", "our", or "us") is committed to
              protecting the privacy and security of the personal data we
              collect and process. This Privacy Policy describes how we collect,
              use, store, disclose, and safeguard your information when you
              access or use our website at{" "}
              <a href="https://www.ovenalogistics.com">
                www.ovenalogistics.com
              </a>
              , our mobile applications (including the Ovena Customer, Rider,
              and Merchant applications), and related delivery and logistics
              services (collectively, the "Services").
            </p>

            <p>
              This Privacy Policy is issued in accordance with the Nigeria Data
              Protection Act 2023 ("NDPA"), the General Application and
              Implementation Directive ("GAID") issued by the Nigeria Data
              Protection Commission ("NDPC"), and the compliance standards of
              our payment, identity verification, and financial infrastructure
              partners, including Mono Technologies Nigeria Limited ("Mono").
            </p>

            <p>
              By accessing or using our Services, you acknowledge that you have
              read and understood the practices described in this Privacy
              Policy.
            </p>
          </div>

          <section id="definitions" className="PrivacyPolicy__section">
            <h2>1. Definitions</h2>
            <p>For the purposes of this Privacy Policy:</p>

            <dl className="PrivacyPolicy__definitions">
              <div>
                <dt>"Account"</dt>
                <dd>
                  Means a unique user profile created to access our Services as
                  a customer, merchant, or rider.
                </dd>
              </div>

              <div>
                <dt>"Data Controller"</dt>
                <dd>
                  Means Ovena Logistics, which determines the purposes and means
                  of processing personal data collected through the Services.
                </dd>
              </div>

              <div>
                <dt>"Device"</dt>
                <dd>
                  Means any internet-enabled smartphone, tablet, or computer
                  used to access the Services.
                </dd>
              </div>

              <div>
                <dt>"Personal Data"</dt>
                <dd>
                  Means any information relating to an identified or
                  identifiable natural person, directly or indirectly, by
                  reference to an identifier such as a name, identification
                  number, location data, online identifier, or financial account
                  reference.
                </dd>
              </div>

              <div>
                <dt>"Service Provider" or "Data Processor"</dt>
                <dd>
                  Means any third-party entity that processes Personal Data on
                  behalf of Ovena Logistics, including cloud hosting providers,
                  mapping services, payment processors, and open-banking
                  verification providers such as Mono.
                </dd>
              </div>

              <div>
                <dt>"Services"</dt>
                <dd>
                  Refers to the website www.ovenalogistics.com, the Ovena mobile
                  applications, and all delivery, logistics, and merchant
                  fulfillment operations provided by Ovena.
                </dd>
              </div>
            </dl>
          </section>

          <section
            id="information-we-collect"
            className="PrivacyPolicy__section"
          >
            <h2>2. Information We Collect</h2>

            <h3>2.1 Personal Data Provided by You</h3>
            <p>
              When you register for an Account, place an order, onboard as a
              merchant, apply as a rider, or contact customer support, we may
              ask you to provide certain personally identifiable information,
              including:
            </p>

            <ul>
              <li>
                <strong>a) Identity and Contact Information:</strong> Full name,
                email address, phone number, profile photograph, and delivery or
                business addresses.
              </li>
              <li>
                <strong>b) Merchant Onboarding Information:</strong> Registered
                business name, Corporate Affairs Commission ("CAC") registration
                number and documents, store operating address, and bank
                settlement account details.
              </li>
              <li>
                <strong>c) Rider Verification (KYC) Information:</strong>{" "}
                Government-issued identification (such as National
                Identification Number (NIN), Driver's License, Voter's Card, or
                International Passport), facial verification photograph, vehicle
                or motorcycle registration details, and emergency guarantor
                contact details.
              </li>
              <li>
                <strong>d) Support and Communications Data:</strong> Records of
                inquiries, dispute submissions, feedback, and attachments sent
                through our in-app support channels or via email to{" "}
                <a href="mailto:support@ovenalogistics.com">
                  support@ovenalogistics.com
                </a>
                .
              </li>
            </ul>

            <h3>
              2.2 Financial and Open-Banking Data (Mono and Payment Partners)
            </h3>
            <p>
              To facilitate payments, verify bank account ownership, prevent
              fraud, and disburse settlements to merchants and riders, Ovena
              integrates with regulated third-party payment processors and
              financial data infrastructure providers, including Mono
              Technologies Nigeria Limited ("Mono").
            </p>

            <p>
              When you link a bank account or undergo account verification
              through Mono's secure interface:
            </p>

            <ul>
              <li>
                <strong>a) Data Processed:</strong> We receive verified account
                metadata, including your account holder name, bank name, account
                number, BVN or identity verification status, and transaction
                reference identifiers.
              </li>
              <li>
                <strong>b) Credentials Not Stored:</strong> Ovena does not
                collect, view, or store your internet banking login credentials,
                PINs, or full payment card security codes (CVV). All financial
                authentication occurs directly within Mono's encrypted, CBN- and
                NDPC-compliant environment.
              </li>
            </ul>

            <h3>2.3 Usage and Device Data</h3>
            <p>
              We collect technical and diagnostic information automatically when
              you access the Services, including your Internet Protocol ("IP")
              address, device model, operating system version, mobile network
              information, unique device identifiers, push notification tokens,
              app crash diagnostics, pages or screens viewed, and order
              interaction timestamps.
            </p>

            <h3>2.4 Location Information</h3>
            <p>
              With your permission, we collect precise (GPS) and approximate
              location data to enable core logistics functionality:
            </p>

            <ul>
              <li>
                <strong>a) Customers:</strong> Location data is collected while
                using the application to display nearby merchants, validate
                delivery coverage, pin drop-off locations, and provide live
                order tracking.
              </li>
              <li>
                <strong>b) Riders:</strong> Location data is collected in both
                the foreground and background while you are online or fulfilling
                an active delivery order so that we can assign nearby
                dispatches, calculate routes and estimated arrival times, and
                provide real-time delivery tracking to customers and merchants.
                You may disable location access at any time through your device
                settings, though doing so will restrict order dispatch and
                tracking features.
              </li>
            </ul>
          </section>

          <section id="lawful-basis" className="PrivacyPolicy__section">
            <h2>3. Lawful Basis and Purpose of Processing</h2>
            <p>
              Under the Nigeria Data Protection Act 2023, Ovena processes your
              Personal Data strictly where a valid lawful basis applies:
            </p>

            <ul>
              <li>
                <strong>3.1 Performance of a Contract:</strong> To create and
                manage your Account, process and deliver orders, coordinate
                riders and merchants, process payments and refunds, and provide
                customer support.
              </li>
              <li>
                <strong>3.2 Legal and Regulatory Compliance:</strong> To verify
                identity and prevent financial fraud, comply with tax,
                accounting, and anti-money-laundering obligations under Nigerian
                law, and respond to lawful requests from regulatory or law
                enforcement authorities.
              </li>
              <li>
                <strong>3.3 Legitimate Interests:</strong> To maintain platform
                safety, monitor system performance, troubleshoot technical
                errors, enforce our Terms of Service, and improve routing and
                delivery efficiency, provided such interests do not override
                your fundamental rights and freedoms.
              </li>
              <li>
                <strong>3.4 Consent:</strong> To link bank accounts or verify
                financial data via Mono, collect precise background GPS
                location, and send promotional communications. You may withdraw
                your consent at any time without affecting the lawfulness of
                processing carried out prior to withdrawal.
              </li>
            </ul>
          </section>

          <section id="data-sharing" className="PrivacyPolicy__section">
            <h2>4. Disclosure and Sharing of Personal Data</h2>
            <p>
              Ovena Logistics does not sell, rent, or trade your Personal Data
              to third parties. We may disclose your information only in the
              following circumstances:
            </p>

            <ul>
              <li>
                <strong>4.1 Marketplace Fulfillment:</strong> When an order is
                placed, relevant order details and your first name are shared
                with the fulfilling Merchant, and your name, phone number, and
                delivery location are shared with the assigned Rider to complete
                delivery.
              </li>
              <li>
                <strong>4.2 Financial and Verification Partners:</strong> With
                regulated payment gateways, settlement banks, and
                identity/open-banking providers such as Mono solely to verify
                account ownership, execute payouts, and process transactions.
              </li>
              <li>
                <strong>4.3 Service Providers:</strong> With vetted third-party
                vendors providing cloud hosting, mapping and navigation APIs,
                SMS/email delivery, and analytics, bound by written data
                processing agreements requiring strict confidentiality and NDPA
                compliance.
              </li>
              <li>
                <strong>4.4 Business Transfers:</strong> In connection with any
                merger, restructuring, financing, or acquisition of all or a
                portion of our business assets, subject to continued protection
                of your Personal Data.
              </li>
              <li>
                <strong>4.5 Legal Obligations:</strong> Where required to comply
                with applicable Nigerian statutes, court orders, subpoenas, or
                lawful directives from the Nigeria Data Protection Commission
                ("NDPC"), the Central Bank of Nigeria ("CBN"), or law
                enforcement agencies.
              </li>
            </ul>
          </section>

          <section id="data-retention" className="PrivacyPolicy__section">
            <h2>5. Data Retention and Account Deletion</h2>

            <h3>5.1 Retention Period</h3>
            <p>
              Ovena retains your Personal Data only for as long as necessary to
              fulfill the purposes set out in this Privacy Policy. Account
              profile information is retained while your Account remains active.
              Transaction, settlement, and KYC records are retained for a
              minimum period of six (6) to seven (7) years to comply with
              Nigerian financial, tax, and regulatory recordkeeping statutes.
            </p>

            <h3>5.2 Account Deletion</h3>
            <p>
              You may request the deletion of your Account and associated
              Personal Data at any time through the Delete Account feature
              within the Ovena mobile application or by sending a written
              request to{" "}
              <a href="mailto:support@ovenalogistics.com">
                support@ovenalogistics.com
              </a>
              . Upon verifying your identity, we will delete or anonymize your
              Personal Data within thirty (30) days, except where retention is
              mandated by law or required to resolve an active dispute.
            </p>
          </section>

          <section id="security" className="PrivacyPolicy__section">
            <h2>6. Security of Your Personal Data</h2>
            <p>
              We maintain administrative, technical, and physical safeguards
              designed to protect Personal Data against unauthorized access,
              alteration, disclosure, or destruction. These measures include
              Transport Layer Security ("TLS") encryption for data in transit,
              cryptographic hashing of authentication credentials, tokenized
              partner integrations (including Mono), strict role-based access
              controls across administrative interfaces, and continuous audit
              logging.
            </p>

            <p>
              While we apply industry-standard security controls, no method of
              electronic transmission or storage is completely immune from risk,
              and we cannot guarantee absolute security.
            </p>
          </section>

          <section id="cross-border" className="PrivacyPolicy__section">
            <h2>7. Cross-Border Data Transfers</h2>
            <p>
              Your Personal Data is primarily processed within Nigeria. However,
              certain cloud infrastructure, mapping, or communication providers
              used by Ovena may store or process data on servers located outside
              Nigeria. Where Personal Data is transferred outside Nigeria, Ovena
              ensures that the recipient jurisdiction or service provider
              maintains an adequate level of data protection and appropriate
              contractual safeguards in compliance with Part VIII of the Nigeria
              Data Protection Act 2023.
            </p>
          </section>

          <section id="your-rights" className="PrivacyPolicy__section">
            <h2>8. Your Data Protection Rights</h2>
            <p>
              In accordance with the Nigeria Data Protection Act 2023, you have
              the following rights regarding your Personal Data:
            </p>

            <ul>
              <li>
                <strong>a) Right of Access:</strong> The right to request
                confirmation of whether we process your Personal Data and obtain
                a copy of such data.
              </li>
              <li>
                <strong>b) Right to Rectification:</strong> The right to request
                correction of inaccurate or incomplete Personal Data.
              </li>
              <li>
                <strong>c) Right to Erasure:</strong> The right to request
                deletion of your Personal Data where there is no overriding
                legal basis for continued retention.
              </li>
              <li>
                <strong>d) Right to Restrict or Object to Processing:</strong>{" "}
                The right to object to processing based on legitimate interests
                or direct marketing, or request restriction of processing in
                specific circumstances.
              </li>
              <li>
                <strong>e) Right to Data Portability:</strong> The right to
                receive your Personal Data in a structured, commonly used, and
                machine-readable format.
              </li>
              <li>
                <strong>f) Right to Withdraw Consent:</strong> The right to
                revoke previously granted consent at any time, including
                disconnecting linked financial accounts through Mono or revoking
                device location permissions.
              </li>
              <li>
                <strong>g) Right to Lodge a Complaint:</strong> The right to
                lodge a complaint with our Data Protection Officer or directly
                with the Nigeria Data Protection Commission (NDPC) if you
                believe your rights under the NDPA have been violated.
              </li>
            </ul>

            <p>
              To exercise any of these rights, please submit a request to{" "}
              <a href="mailto:support@ovenalogistics.com">
                support@ovenalogistics.com
              </a>
              . We will respond to all verified requests within thirty (30)
              days.
            </p>
          </section>

          <section id="children" className="PrivacyPolicy__section">
            <h2>9. Children's Privacy</h2>
            <p>
              Our Services are not directed to individuals under the age of
              eighteen (18). Ovena does not knowingly collect Personal Data from
              anyone under 18 years of age. If you are a parent or guardian and
              become aware that a minor has provided Personal Data to us, please
              contact{" "}
              <a href="mailto:support@ovenalogistics.com">
                support@ovenalogistics.com
              </a>{" "}
              so that we may promptly remove the information and terminate the
              Account.
            </p>
          </section>

          <section id="third-party" className="PrivacyPolicy__section">
            <h2>10. Third-Party Links and Services</h2>
            <p>
              Our Services may contain links to or integrations with third-party
              websites, payment portals, or services (including Mono) that are
              not operated by Ovena. This Privacy Policy does not govern the
              privacy practices of third parties. We encourage you to review the
              privacy policies of every third-party service you interact with.
            </p>
          </section>

          <section id="policy-changes" className="PrivacyPolicy__section">
            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our operations, technology, partner requirements, or
              legal obligations. Any updates will be posted on this page at{" "}
              <a href="https://www.ovenalogistics.com/privacy">
                www.ovenalogistics.com/privacy
              </a>{" "}
              with a revised "Last updated" date. Continued use of the Services
              after any update constitutes acknowledgment of the revised Privacy
              Policy.
            </p>
          </section>

          <section id="contact" className="PrivacyPolicy__section">
            <h2>12. Contact Us</h2>
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data protection practices, please contact
              our Data Protection Officer:
            </p>

            <div className="PrivacyPolicy__contact-card">
              <div className="PrivacyPolicy__contact-icon" aria-hidden="true">
                @
              </div>

              <div>
                <h3>Ovena Logistics</h3>
                <p>
                  Email:{" "}
                  <a href="mailto:support@ovenalogistics.com">
                    support@ovenalogistics.com
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <a href="https://www.ovenalogistics.com">
                    www.ovenalogistics.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          <div className="PrivacyPolicy__footer">
            <p>Thank you for trusting Ovena with your information.</p>
            <a
              href="#top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top ↑
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
