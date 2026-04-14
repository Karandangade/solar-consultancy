var express = require("express");
const exe = require("../connection");
var route = express.Router();
const nodemailer = require("nodemailer");

route.get("/", async function (req, res) {
    var slider = await exe("SELECT * FROM slider")
    var whyChooseUs = await exe("SELECT * FROM why_choose_us")
    var keyBenefits = await exe("SELECT * FROM key_benefits")
    var stats = await exe("SELECT * FROM stat")
    var contact = await exe("SELECT * FROM contact LIMIT 1")
    var company_logo = await exe("SELECT * FROM company_logo LIMIT 1")
    res.render("user/home.ejs", {
        slider, whyChooseUs, keyBenefits, stats,
        contact: contact[0] || {},
        company_logo: company_logo[0] || {},
        d: null
    });
});


route.get("/about", async function (req, res) {

    var hero = await exe("SELECT * FROM about WHERE about_id=1");
    var story = await exe("SELECT * FROM about WHERE about_id=2");
    var mission = await exe("SELECT * FROM about WHERE about_id=3");

    res.render("user/about.ejs", { hero, story, mission });
});


// contact(contact_id,title,subtitle,contact_back_image,address,mobile,email,map_location,facebook,instagram,whatsapp)
route.get("/contact", async function (req, res) {
    res.render("user/contact.ejs");
});


//services(service_id,service_badge,title,image,description,highlight_line)
route.get("/service", async function (req, res) {
    var service = await exe(`select * from services`)
    res.render("user/service.ejs", { service });
});




route.get("/project", async function (req, res) {
    var project_solar = await exe(`select * from project where image_type='solar'`)
    var project_meter = await exe(`select * from project where image_type='meter'`)
    var projectHeroBanner = await exe(`select * from project_hero_banner`)
    res.render("user/project.ejs", { project_solar, project_meter, projectHeroBanner });
});

route.post("/save_message", async function (req, res) {
    var d = req.body;
    var data = await exe(`insert into user_message (name,email,mobile,city,message) values (?,?,?,?,?)`, [d.name, d.email, d.mobile, d.city, d.message]);
    res.redirect("/contact");
})

// ─── HERO FORM: Send Enquiry Mail ───────────────────────────────────────────
route.post("/send_enquiry", async function (req, res) {
    try {
        const { name, mobile, email, monthlyBill, pincode } = req.body;

        if (!name || !email) {
            return res.json({ status: false, message: "Name and Email are required." });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        });

        await transporter.sendMail({
            from: `"Prakash Solar Energy" <${process.env.EMAIL}>`,
            to: email,
            subject: "Thank You for Your Enquiry – Prakash Solar Energy",
            html: `
            <div style="max-width:560px;margin:auto;font-family:Segoe UI,Arial,sans-serif;background:#f0f6ff;padding:24px;border-radius:12px;">
              <div style="text-align:center;padding-bottom:16px;border-bottom:2px solid #d0e4f7;">
                <h2 style="margin:0;color:#0b3954;font-size:22px;">☀️ Prakash Solar Energy</h2>
                <p style="margin:4px 0 0;color:#2a6780;font-size:13px;">Enquiry Confirmation</p>
              </div>

              <div style="padding:20px 0;">
                <p style="font-size:15px;color:#333;">Dear <strong>${name}</strong>,</p>
                <p style="font-size:14px;color:#555;line-height:1.6;">
                  Thank you for reaching out to us! We have received your enquiry and our team will contact you shortly.
                </p>

                <div style="background:#ffffff;border-radius:10px;padding:16px 20px;margin-top:16px;border:1px solid #d0e4f7;">
                  <h4 style="margin:0 0 12px;color:#0b3954;font-size:14px;text-transform:uppercase;letter-spacing:1px;">Your Enquiry Details</h4>
                  <table style="width:100%;font-size:14px;color:#333;border-collapse:collapse;">
                    <tr><td style="padding:6px 0;color:#666;width:45%;">📛 Name</td><td style="padding:6px 0;font-weight:600;">${name}</td></tr>
                    <tr><td style="padding:6px 0;color:#666;">📱 Mobile</td><td style="padding:6px 0;font-weight:600;">${mobile || '—'}</td></tr>
                    <tr><td style="padding:6px 0;color:#666;">✉️ Email</td><td style="padding:6px 0;font-weight:600;">${email}</td></tr>
                    <tr><td style="padding:6px 0;color:#666;">⚡ Monthly Bill</td><td style="padding:6px 0;font-weight:600;">₹${monthlyBill || '—'}</td></tr>
                    <tr><td style="padding:6px 0;color:#666;">📍 Pincode</td><td style="padding:6px 0;font-weight:600;">${pincode || '—'}</td></tr>
                  </table>
                </div>

                <p style="font-size:13px;color:#888;margin-top:20px;line-height:1.6;">
                  Our solar experts will analyze your requirements and get back to you within 24 hours.<br>
                  For urgent queries, feel free to call us directly.
                </p>
              </div>

              <div style="text-align:center;padding-top:16px;border-top:1px solid #d0e4f7;">
                <p style="margin:0;font-size:12px;color:#aaa;">© 2025 Prakash Solar Energy. All rights reserved.</p>
              </div>
            </div>`
        });

        return res.json({ status: true, message: "Mail sent successfully! Check your inbox." });

    } catch (err) {
        console.error("Send Enquiry Error:", err);
        return res.json({ status: false, message: "Failed to send mail. Please try again." });
    }
});

route.post('/calculater', async (req, res) => {
    try {

        const monthlyBill = parseFloat(req.body.monthlyBill);
        const pincode = (req.body.pincode || '').toString().trim();

        if (!monthlyBill || monthlyBill < 100) {
            return res.json({ error: "Enter valid monthly bill (min ₹100)." });
        }

        const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pincode + ' Maharashtra')}`;

        const rows = await exe("SELECT * FROM solar_settings WHERE id=1");
        if (!rows.length) {
            return res.json({ error: "Solar settings not configured." });
        }

        const s = rows[0];

        /* STEP 1: Units */
        const perUnitRate = 8;
        const monthlyUnits = monthlyBill / perUnitRate;

        /* STEP 2: System Size */
        const unitsPerKW = 120;
        let systemKW = monthlyUnits / unitsPerKW;
        systemKW = Math.ceil(systemKW * 10) / 10;

        /* STEP 3: Cost */
        const roofArea = Math.ceil(systemKW * Number(s.roofPerKW));
        const totalCost = Math.round(systemKW * Number(s.costPerKW));

        /* STEP 4: Subsidy */
        let subsidy = 0;
        if (systemKW <= 1) subsidy = Number(s.subsidy1);
        else if (systemKW <= 3) subsidy = Number(s.subsidy2);
        else subsidy = Number(s.subsidy3);

        const netCost = Math.max(totalCost - subsidy, 0);

        /* STEP 5: Savings (FULL BILL) */
        const monthlySaving = monthlyBill;
        const yearlySaving = monthlySaving * 12;

        /* STEP 6: EMI */
        const annualRate = parseFloat(s.interestRate) || 0;
        const monthlyRate = (annualRate / 100) / 12;
        const totalMonths = s.emiTenure * 12;

        let emi = 0;

        if (monthlyRate > 0) {
            emi = (netCost * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
        } else {
            emi = netCost / totalMonths;
        }

        emi = Math.round(emi);

        /* STEP 7: ROI & Payback */
        const roi = netCost > 0
            ? ((yearlySaving / netCost) * 100).toFixed(1)
            : "0";

        const payback = yearlySaving > 0
            ? (netCost / yearlySaving).toFixed(1)
            : "N/A";

        return res.json({
            pincode,
            mapLink,
            systemKW,
            roofArea,
            totalCost: totalCost.toLocaleString('en-IN'),
            subsidy: subsidy.toLocaleString('en-IN'),
            netCost: netCost.toLocaleString('en-IN'),
            monthlySaving: monthlySaving.toLocaleString('en-IN'),
            yearlySaving: yearlySaving.toLocaleString('en-IN'),
            emi: emi.toLocaleString('en-IN'),
            emiTenure: s.emiTenure,
            interestRate: annualRate,
            roi,
            payback
        });

    } catch (err) {
        console.error(err);
        return res.json({ error: "Server error." });
    }
});
module.exports = route;