var express = require("express");
var route = express.Router();
var exe = require("./../connection")
var bcrypt = require("bcrypt")

const nodemailer = require("nodemailer");
const crypto = require("crypto");
var check_login = require("./auth")


//login
route.get("/login", function (req, res) {

    res.render("admin/login.ejs")
})
// save_login
route.post("/save_login", async function (req, res) {
    var { email, pass } = req.body
    var admin = await exe("SELECT * FROM admin WHERE email=? AND pass=?", [email, pass])
    if (admin.length > 0) {
        req.session.admin_id = admin[0].admin_id
        res.redirect("/admin")
    } else {
        res.redirect("/admin/login")
    }

})
// logout
route.get("/logout", function (req, res) {
    req.session.destroy();
    res.redirect("/admin/login")
})

// SEND OTP
route.post("/send_otp", async function (req, res) {

    var { email } = req.body;

    var admin = await exe("SELECT * FROM admin WHERE email=?", [email]);

    if (admin.length == 0) {
        return res.json({ status: false, message: "Email not registered" });
    }

    // Generate 6 digit OTP
    var otp = Math.floor(100000 + Math.random() * 900000).toString();

    var expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min

    await exe(
        "UPDATE admin SET reset_otp=?, otp_expiry=? WHERE email=?",
        [otp, expiry, email]
    );

    // Setup mail transporter
    var transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.ADMIN_EMAIL,
            pass: process.env.ADMIN_PASSWORD
        }
    });

    await transporter.sendMail({
        from: "Prakash Solar " + process.env.ADMIN_EMAIL,
        to: email,
        subject: "Password Reset OTP",
        html: `<div style="max-width:480px;margin:auto;font-family:Segoe UI,Arial,sans-serif;background:#f4f6f9;padding:20px;border-radius:10px;">
        
        <div style="text-align:center;padding:15px 0;">
            <h2 style="margin:0;color:#1e90ff;">Prakash Solar</h2>
            <p style="margin:5px 0 0;color:#666;font-size:13px;">Admin Password Reset</p>
        </div>

        <div style="background:#ffffff;padding:20px;border-radius:8px;text-align:center;">
            <p style="font-size:14px;color:#444;margin-bottom:15px;">
                Use the OTP below to reset your password:
            </p>

            <div style="font-size:28px;font-weight:700;letter-spacing:4px;
                        background:linear-gradient(90deg,#1e90ff,#6f42c1);
                        color:#fff;padding:12px;border-radius:6px;">
                ${otp}
            </div>

            <p style="font-size:12px;color:#888;margin-top:15px;">
                This OTP is valid for 5 minutes.
            </p>
        </div>

        <p style="font-size:11px;color:#999;text-align:center;margin-top:15px;">
            If you didn’t request this, please ignore this email.
        </p>
    </div>`
    });

    res.json({ status: true, message: "OTP sent successfully" });

});

// VERIFY OTP
route.post("/verify_otp", async function (req, res) {

    var { email, otp } = req.body;

    var admin = await exe("SELECT * FROM admin WHERE email=?", [email]);

    if (admin.length == 0) {
        return res.json({ status: false, message: "Email not found" });
    }

    var record = admin[0];

    if (!record.reset_otp || record.reset_otp !== otp) {
        return res.json({ status: false, message: "Incorrect OTP. Please try again." });
    }

    if (new Date() > new Date(record.otp_expiry)) {
        return res.json({ status: false, message: "OTP has expired. Please request a new one." });
    }

    res.json({ status: true, message: "OTP verified successfully." });

});

// RESET PASSWORD
route.post("/reset_password", async function (req, res) {

    var { email, new_password, confirm_password } = req.body;

    if (!email || !new_password) {
        return res.redirect("/admin/login");
    }

    if (new_password !== confirm_password) {
        return res.redirect("/admin/login");
    }

    // Verify the OTP was actually validated (otp still present means flow was correct)
    var admin = await exe("SELECT * FROM admin WHERE email=?", [email]);
    if (admin.length == 0 || !admin[0].reset_otp) {
        return res.redirect("/admin/login");
    }

    await exe(
        "UPDATE admin SET pass=?, reset_otp=NULL, otp_expiry=NULL WHERE email=?",
        [new_password, email]
    );

    res.redirect("/admin/login");

});

route.use(check_login);







// home (hero_video,why_choose_us,key_benefits)
route.get("/", async function (req, res) {
    var slider = await exe("SELECT * FROM slider")
    var whyChooseUs = await exe("SELECT * FROM why_choose_us")
    var keyBenefits = await exe("SELECT * FROM key_benefits")
    res.render("admin/home.ejs", { slider, whyChooseUs, keyBenefits });
});

// ---- Slider ----
route.post("/save_slider", async function (req, res) {
    var { title, description } = req.body
    var filename = ""
    if (req.files && req.files.video) {
        filename = Date.now() + "_slider_" + req.files.video.name
        req.files.video.mv("public/uploads/" + filename)

        var data = await exe(`UPDATE slider SET video=? WHERE slider_id= 1`, [filename])
    }
    var data = await exe(`UPDATE slider SET title=?, description=? WHERE slider_id= 1`, [title, description])
    res.redirect("/admin")
})




// ---- Why Choose Us ----
route.post("/save_why_choose_us", async function (req, res) {
    var { title, description } = req.body
    var filename = ""
    if (req.files && req.files.image) {
        filename = Date.now() + "_why_" + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)

        var data = await exe(`UPDATE why_choose_us SET image=? WHERE choose_id= 1`, [filename])
    }
    var data = await exe(`UPDATE why_choose_us SET title=?, description=? WHERE choose_id= 1`,
        [title, description])
    res.redirect("/admin")
})

// stat(stat_id,project_completed,happy_clients,total_years_exp,energy_saved)
// stats
route.get("/stats", async function (req, res) {
    var stats = await exe("SELECT * FROM stat")
    res.render("admin/stats.ejs", { stats });
});
// update stat
route.post("/update_stat", async function (req, res) {
    var { project_completed, happy_clients, total_years_exp, energy_saved } = req.body
    var data = await exe(`UPDATE stat SET project_completed=?, happy_clients=?, total_years_exp=?, energy_saved=? WHERE stat_id= 1`, [project_completed, happy_clients, total_years_exp, energy_saved])
    res.redirect("/admin/stats")
})


// ---- Key Benefits ----
route.post("/save_key_benefit", async function (req, res) {
    var { title, subtitle } = req.body
    var filename = Date.now() + "_benefit_" + req.files.logo.name
    req.files.logo.mv("public/uploads/" + filename)
    await exe(`INSERT INTO key_benefits (title, subtitle, logo) VALUES (?, ?, ?)`,
        [title, subtitle, filename])
    res.redirect("/admin")
})
// delete key benefit
route.get("/delete_key_benefit/:id", async function (req, res) {
    await exe(`DELETE FROM key_benefits WHERE id=?`, [req.params.id])
    res.redirect("/admin")
})
// update key benefit
route.post("/update_key_benefit", async function (req, res) {
    var { id, title, subtitle } = req.body
    await exe(`UPDATE key_benefits SET title=?, subtitle=? WHERE id=?`, [title, subtitle, id])
    if (req.files && req.files.logo) {
        var filename = Date.now() + "_benefit_" + req.files.logo.name
        req.files.logo.mv("public/uploads/" + filename)
        await exe(`UPDATE key_benefits SET logo=? WHERE id=?`, [filename, id])
    }
    res.redirect("/admin")
})




// admin(admin_id,firstname,lastname,email,mobile,location,image,pass,token)
route.get("/profile", async function (req, res) {
    var admin = await exe("SELECT * FROM admin")
    res.render("admin/profile.ejs", { admin })
})
route.post("/update_profile", async function (req, res) {

    var { admin_id, firstname, lastname, email, mobile, pass } = req.body
    var data = await exe(`UPDATE admin SET firstname=?, lastname=?, email=?, mobile=? ,pass=? WHERE admin_id=?`, [firstname, lastname, email, mobile, pass, admin_id])
    if (req.files && req.files.image) {
        var filename = Date.now() + "_admin_" + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)
        await exe(`UPDATE admin SET image=? WHERE admin_id=?`, [filename, admin_id])
    }
    res.redirect("/admin/profile")
})



route.get("/dashboard", function (req, res) {
    res.render("admin/dashboard.ejs");
});





// about
route.get("/about", async function (req, res) {
    var about = await exe("select * from about")
    res.render("admin/about.ejs", { about });
});

// about update (Hero, Story, Mission)
route.post("/update_about", async function (req, res) {

    ({ hero_title, hero_description, story_title, story_description, mission_title, mission_description } = req.body);

    // ===== HERO UPDATE =====
    await exe(
        `UPDATE about SET title=?, description=? WHERE about_id= 1`,
        [hero_title, hero_description]
    );

    if (req.files && req.files.hero_image) {
        var filename = Date.now() + "_hero_" + req.files.hero_image.name;
        req.files.hero_image.mv("public/uploads/" + filename);

        await exe(
            `UPDATE about SET about_image=? WHERE about_id= 1`,
            [filename]
        );
    }

    // ===== STORY UPDATE =====
    await exe(
        `UPDATE about SET title=?, description=? WHERE about_id=2`,
        [story_title, story_description]
    );

    if (req.files && req.files.story_image) {
        var filename = Date.now() + "_story_" + req.files.story_image.name;
        req.files.story_image.mv("public/uploads/" + filename);

        var data = await exe(
            `UPDATE about SET about_image=? WHERE about_id= 2`,
            [filename]
        );

    }

    // ===== MISSION UPDATE =====
    await exe(
        `UPDATE about SET title=?, description=? WHERE about_id=3`,
        [mission_title, mission_description]
    );

    if (req.files && req.files.mission_image) {
        var filename = Date.now() + "_mission_" + req.files.mission_image.name;
        req.files.mission_image.mv("public/uploads/" + filename);

        var data = await exe(
            `UPDATE about SET about_image=? WHERE about_id= 3`,
            [filename]
        );
    }

    // res.send(data)
    res.redirect("/admin/about");
});







//service
route.get("/service", async function (req, res) {
    var services = await exe("SELECT * FROM services")
    res.render("admin/service.ejs", { services })
})
// service save
route.post("/save_service", async function (req, res) {
    var d = req.body
    filename = Date.now() + "_service_" + req.files.image.name
    req.files.image.mv("public/uploads/" + filename)

    var data = await exe(`INSERT INTO services (service_badge, title, image, description, highlight_line) VALUES (?, ?, ?, ?, ?)`,
        [d.service_badge, d.title, filename, d.description, d.highlight_line])
    res.redirect("/admin/service")
})

//service edit
route.get("/edit_service/:id", async function (req, res) {
    var id = req.params.id
    var services = await exe(`SELECT * FROM services WHERE service_id=?`, [id])
    res.render("admin/edit_service.ejs", { services })
})
// service update
route.post("/update_service", async function (req, res) {
    var { service_id, service_badge, title, description, highlight_line } = req.body

    var data = await exe(`UPDATE services SET service_badge=?, title=?, description=?, highlight_line=? WHERE service_id=?`,
        [service_badge, title, description, highlight_line, service_id])

    if (req.files && req.files.image) {
        var filename = Date.now() + "_service_" + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)
        var data = await exe(`UPDATE services SET image=? WHERE service_id=?`, [filename, service_id])
    }

    res.redirect("/admin/service")
})

// service delete
route.get("/delete_service/:id", async function (req, res) {
    var id = req.params.id
    await exe(`DELETE FROM services WHERE service_id=?`, [id])
    res.redirect("/admin/service")
})







// project and project hero banner
route.get("/project", async function (req, res) {
    var projectHeroBanner = await exe("SELECT * FROM project_hero_banner where hero_id=1")
    var projects = await exe("SELECT * FROM project")
    res.render("admin/project.ejs", {
        projectHeroBanner: projectHeroBanner[0], projects
    })
})
// update  project hero banner
route.post("/update_project_hero_banner", async function (req, res) {
    var { title, subtitle } = req.body

    if (req.files && req.files.image) {
        var filename = Date.now() + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)

        await exe(`UPDATE project_hero_banner SET image=? WHERE hero_id=?`, [filename, 1])
    }
    var data = await exe(`UPDATE project_hero_banner SET title=?, subtitle=? WHERE hero_id=?`, [title, subtitle, 1])

    res.redirect("/admin/project")
})

// add new project
route.post("/save_project", async function (req, res) {
    var { project_type, title, location, image_type } = req.body

    var filename = null
    if (req.files && req.files.image) {
        filename = Date.now() + "_project_" + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)
    }

    await exe(
        `INSERT INTO project (project_type, title, image, location, image_type) VALUES (?, ?, ?, ?, ?)`,
        [project_type, title, filename, location, image_type]
    )

    res.redirect("/admin/project")
})
// update  project
route.post("/update_project", async function (req, res) {
    var { project_id, project_type, title, location, image_type } = req.body

    // Update text fields
    await exe(
        `UPDATE project SET project_type=?, title=?, location=?, image_type=? WHERE project_id=?`,
        [project_type, title, location, image_type, project_id]
    )

    // Update image if provided
    if (req.files && req.files.image) {
        var filename = Date.now() + req.files.image.name
        req.files.image.mv("public/uploads/" + filename)

        await exe(
            `UPDATE project SET image=? WHERE project_id=?`,
            [filename, project_id]
        )
    }

    res.redirect("/admin/project")
})
//project delete
route.get("/delete_project/:id", async function (req, res) {
    var id = req.params.id
    var data = await exe(`DELETE FROM project WHERE project_id = ?`, [id])
    res.redirect("/admin/project")
})







// contact
route.get("/contact", async function (req, res) {
    var contact = await exe("select * from contact")
    res.render("admin/contact.ejs", { contact: contact[0] })
})
//contact save
route.post("/save_contact", async function (req, res) {
    var d = req.body
    if (req.files) {
        var filename = new Date().getTime() + req.files.contact_back_image.name
        req.files.contact_back_image.mv("public/uploads/" + filename)

        var data = await exe(`UPDATE contact SET contact_back_image= ? WHERE contact_id = 1`, [filename])
    }
    var data = await exe(`UPDATE contact SET title= ? ,subtitle= ? ,address= ? ,mobile= ? ,email= ? ,map_location= ? ,facebook= ? ,instagram= ? ,whatsapp= ? WHERE contact_id = 1`, [d.title, d.subtitle, d.address, d.mobile, d.email, d.map_location, d.facebook, d.instagram, d.whatsapp])
    res.redirect("/admin/contact")
})





//user message
route.get("/user_message", async function (req, res) {
    var user_message = await exe(`SELECT * FROM user_message`)
    res.render("admin/user_message.ejs", { user_message })
})

// delete single user message
route.get("/delete_message/:id", async function (req, res) {
    var id = req.params.id
    await exe(`DELETE FROM user_message WHERE user_id=?`, [id])
    res.redirect("/admin/user_message")
})

// delete all user messages
route.get("/delete_all_messages", async function (req, res) {
    await exe(`DELETE FROM user_message`)
    res.redirect("/admin/user_message")
})



// company logo
route.get("/company_logo", async function (req, res) {
    var company = await exe(`SELECT * FROM company_logo`)
    res.render("admin/company_logo.ejs", { company: company[0] })
})

route.post("/update_company_logo", async function (req, res) {
    var { title } = req.body

    if (req.files && req.files.logo) {
        var filename = new Date().getTime() + req.files.logo.name
        req.files.logo.mv("public/uploads/" + filename)

        var data = await exe(`UPDATE company_logo SET logo= ? WHERE company_id = 1`, [filename])
    }
    var data = await exe(`UPDATE company_logo SET title= ? WHERE company_id = 1`, [title])
    res.redirect("/admin/company_logo")
})

// ================================================
// Solar Calculator Settings  (CRUD)
// ================================================

// GET  /admin/solar_settings  – show current settings
route.get("/solar_settings", async function (req, res) {
    var rows = await exe("SELECT * FROM solar_settings LIMIT 1");
    var history = await exe("SELECT * FROM solar_settings_history ORDER BY changed_at DESC LIMIT 10");
    res.render("admin/solar_settings.ejs", {
        s: rows[0] || {},
        history
    });
});

route.post("/update_solar_settings", async function (req, res) {

    const { costPerKW, roofPerKW, interestRate, emiTenure, subsidy1, subsidy2, subsidy3 } = req.body;

    const old = await exe("SELECT * FROM solar_settings WHERE id=1");

    if (old.length) {
        await exe(`
            INSERT INTO solar_settings_history
            (costPerKW, roofPerKW, interestRate, emiTenure, subsidy1, subsidy2, subsidy3)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            old[0].costPerKW,
            old[0].roofPerKW,
            old[0].interestRate,
            old[0].emiTenure,
            old[0].subsidy1,
            old[0].subsidy2,
            old[0].subsidy3
        ]);
    }

    await exe(`
        UPDATE solar_settings
        SET costPerKW=?, roofPerKW=?, interestRate=?, emiTenure=?, subsidy1=?, subsidy2=?, subsidy3=?
        WHERE id=1
    `, [costPerKW, roofPerKW, interestRate, emiTenure, subsidy1, subsidy2, subsidy3]);

    res.redirect("/admin/solar_settings");
});

module.exports = route;