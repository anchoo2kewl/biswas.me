//! Writes the resume from `lib/profile.json`: `public/resume.html`, and the same page as a PDF, which Chrome prints.
use serde_json::Value;
use std::error::Error;
use std::path::Path;
use std::process::{self, Command};
use std::{env, fs};

const CSS: &str = include_str!("resume.css");
const CHROME: &str = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const STRONG: [&str; 5] = [
    "~40 engineers",
    "~15-engineer organization",
    "~70 engineers",
    "patent-pending database-security technology",
    "99.99% uptime SLAs",
];

/// A text that must be present: a wrong name in `lib/profile.json` stops the program.
#[track_caller]
fn text(value: &Value) -> &str {
    value.as_str().expect("lib/profile.json has no text here")
}

fn optional(value: &Value) -> &str {
    value.as_str().unwrap_or("")
}

fn escape(value: &str) -> String {
    value.replace('&', "&amp;").replace('<', "&lt;").replace('>', "&gt;").replace('"', "&quot;").replace('\'', "&#x27;")
}

#[track_caller]
fn each(items: &Value, write: impl Fn(&Value) -> String) -> String {
    items.as_array().expect("lib/profile.json has no list here").iter().map(write).collect()
}

fn link(name: &str, url: &str) -> String {
    match url {
        "" => escape(name),
        _ => format!(r#"<a href="{}">{}</a>"#, escape(url), escape(name)),
    }
}

/// Escaped text in which each phrase of `noteLinks` is a link.
fn linked(profile: &Value, value: &str) -> String {
    let links = profile["noteLinks"].as_object().expect("lib/profile.json has no noteLinks").iter();
    links.fold(escape(value), |text, (phrase, url)| text.replace(&escape(phrase), &link(phrase, self::text(url))))
}

fn emphasized(html: String) -> String {
    STRONG.iter().fold(html, |html, phrase| html.replace(phrase, &format!("<strong>{phrase}</strong>")))
}

fn page(p: &Value) -> String {
    let e = |name: &str| escape(text(&p[name]));
    let skills = each(&p["skills"], |skill| {
        let (name, detail) = (escape(text(&skill["name"])), escape(text(&skill["text"])));
        format!(r#"<div class="r-skill"><h3>{name}</h3><p>{detail}</p></div>"#)
    });
    let education = each(&p["education"], |item| {
        let field = |name: &str| escape(text(&item[name]));
        let note = match optional(&item["note"]) {
            "" => String::new(),
            _ => format!(r#"<p class="r-research">{}</p>"#, field("note")),
        };
        let (degree, school, year) = (field("degree"), field("school"), field("year"));
        format!(r#"<div class="r-education"><h3>{degree}</h3><p>{school}, {year}</p>{note}</div>"#)
    });
    let jobs = each(&p["experience"], |job| {
        let bullets = each(&job["bullets"], |item| format!("<li>{}</li>", emphasized(linked(p, text(item)))));
        let note = match optional(&job["note"]) {
            "" => String::new(),
            note => format!(r#"<p class="r-note">{}</p>"#, linked(p, note)),
        };
        let (title, period) = (escape(text(&job["title"])), escape(text(&job["period"])));
        let company = link(text(&job["company"]), optional(&job["url"]));
        format!(
            r#"<article class="r-job"><div class="r-job-heading"><h3>{title} @ {company}</h3><span class="r-date">{period}</span></div><ul>{bullets}</ul>{note}</article>"#
        )
    });
    format!(
        r#"<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Anshuman Biswas | Cybersecurity Engineering Leader Resume</title><meta name="description" content="Cybersecurity engineering executive. Ransomware detection, CVE vulnerability automation, patent-pending database security and multi-team leadership."><link rel="canonical" href="https://biswas.me/resume"><style>
{CSS}</style></head><body style="margin:0"><main class="resume-page"><nav class="r-toolbar" aria-label="Resume actions"><a href="/">← Back to website</a><a href="/AnshumanBiswas.pdf" download="Anshuman_Biswas_Resume.pdf">Download PDF ↓</a></nav>
<article class="r-sheet" aria-label="Anshuman Biswas resume">
<header class="r-header"><h1>{name}</h1><p class="r-title">{title}</p><p class="r-focus">{focus}</p><p class="r-contact">{location} | <a href="mailto:{email}">{email}</a> | {phone}</p><p class="r-contact"><a href="{website}">biswas.me</a> | <a href="{linkedin}">LinkedIn</a> | <a href="{github}">github.com/anchoo2kewl</a></p></header>
<aside class="r-aside"><section><h2>About</h2><p>{about}</p><p>{ai}</p></section><section><h2>Skills</h2>{skills}</section><section><h2>Education</h2>{education}</section></aside>
<div class="r-body"><section class="r-aisec"><h2>Security and AI</h2><p>{security}</p></section><section aria-label="Experience"><h2>Experience</h2>{jobs}<p class="r-note r-earlier">{earlier}</p></section></div>
</article></main></body></html>"#,
        name = e("name"),
        title = e("title"),
        focus = e("focus"),
        location = e("location"),
        email = e("email"),
        phone = e("phone"),
        website = e("website"),
        linkedin = e("linkedin"),
        github = e("github"),
        about = e("about"),
        ai = e("ai"),
        security = e("aiSecurity"),
        earlier = linked(p, text(&p["earlier"])),
    )
}

/// The number of pages: a page object has the type `/Page`, the page tree has `/Pages`.
fn pages(pdf: &[u8]) -> usize {
    pdf.windows(12).filter(|part| part.starts_with(b"/Type /Page") && part[11] != b's').count()
}

fn main() -> Result<(), Box<dyn Error>> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../..").canonicalize()?;
    let profile: Value = serde_json::from_str(&fs::read_to_string(root.join("lib/profile.json"))?)?;
    let page = page(&profile);

    let work = env::temp_dir().join(format!("resume-{}", process::id()));
    fs::create_dir(&work)?;
    let result = print(&page, &work);
    fs::remove_dir_all(&work)?;
    let pdf = result?;
    let count = pages(&pdf);
    if count != 1 {
        return Err(format!("The resume has {count} pages. Make it fit on one page.").into());
    }
    fs::write(root.join("public/resume.html"), page)?;
    fs::write(root.join("public/AnshumanBiswas.pdf"), pdf)?;
    println!("Wrote public/resume.html and public/AnshumanBiswas.pdf (one page).");
    Ok(())
}

/// The page as a PDF. Chrome keeps its files in `work`.
fn print(page: &str, work: &Path) -> Result<Vec<u8>, Box<dyn Error>> {
    let (html, pdf) = (work.join("resume.html"), work.join("resume.pdf"));
    fs::write(&html, page)?;
    let chrome = env::var("CHROME").unwrap_or_else(|_| CHROME.into());
    let printed = Command::new(&chrome)
        .args(["--headless", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer"])
        .arg(format!("--user-data-dir={}", work.join("chrome").display()))
        .arg(format!("--print-to-pdf={}", pdf.display()))
        .arg(format!("file://{}", html.display()))
        .output()
        .map_err(|error| format!("Cannot start {chrome} (CHROME sets another path): {error}"))?;
    if !printed.status.success() {
        return Err(format!("Chrome failed: {}", String::from_utf8_lossy(&printed.stderr)).into());
    }
    Ok(fs::read(pdf)?)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn profile() -> Value {
        serde_json::from_str(include_str!("../../../lib/profile.json")).unwrap()
    }

    #[test]
    fn text_is_escaped_and_phrases_are_links() {
        let mut profile = profile();
        profile["noteLinks"] = json!({"R&D": "https://example.com/?a=1&b=2"});
        profile["experience"] =
            json!([{"title": "<Lead>", "company": "Sample", "period": "2020", "bullets": ["R&D for ~40 engineers"]}]);
        let html = page(&profile);
        assert!(html.contains("&lt;Lead&gt; @ Sample</h3>"));
        assert!(html.contains(
            r#"<li><a href="https://example.com/?a=1&amp;b=2">R&amp;D</a> for <strong>~40 engineers</strong></li>"#
        ));
    }

    #[test]
    #[should_panic(expected = "no list here")]
    fn a_missing_section_is_an_error() {
        let mut profile = profile();
        profile.as_object_mut().unwrap().remove("experience");
        page(&profile);
    }

    #[test]
    fn pages_are_counted() {
        assert_eq!(pages(b"<</Type /Pages /Count 2>> <</Type /Page\n>> <</Type /Page /X 1>>"), 2);
    }
}
