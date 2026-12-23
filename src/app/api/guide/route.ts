import { NextResponse } from 'next/server';
import {
  PROFILE,
  DISCIPLINES,
  PROJECTS,
  EXPERIENCE,
  TESTIMONIALS,
} from '@/data/portfolio';
import { ALL_FAQS } from '@/data/portfolioExtended';

/**
 * Verified FAQ-based responder backing The Keeper's Guide.
 * Honestly labelled as FAQ-based (never pretends to be an LLM when no API key is configured).
 */
function answerFromVerifiedPortfolio(rawQuestion: string): string {
  const q = rawQuestion.toLowerCase();

  if (/(email|phone|contact|hire|call|reach|location|bangalore|bengaluru)/.test(q)) {
    return `Dheeraj Kumar is based in ${PROFILE.location} and is ${PROFILE.availability.toLowerCase()}. Email: ${PROFILE.email} · Phone: ${PROFILE.phone}. Socials: LinkedIn (/in/dheerajmsd), Instagram (@dheeraj_klaus), Facebook (/dheeraj2811).`;
  }
  if (/(skill|stack|tech|platform|shopify|wordpress|elementor|html|css|js|javascript|adobe|xd)/.test(q)) {
    return `Verified stack & disciplines: ${DISCIPLINES.map((d) => `${d.title} (${d.tools.join(', ')})`).join('; ')}. He also delivers Elementor, responsive builds, website maintenance, backups, security, and on-page SEO.`;
  }
  if (/(experience|work|company|companies|job|role|bova|shopa|buzzz|brandshark|career)/.test(q)) {
    const work = EXPERIENCE.filter((e) => e.type === 'Work')
      .map((e) => `${e.company} (${e.period}, ${e.role})`)
      .join(' · ');
    return `Verified work experience (4 roles, 5+ years): ${work}.`;
  }
  if (/(education|degree|bsc|university|cert|course|study)/.test(q)) {
    return `Education: ${PROFILE.education} — formal foundation in UX design, visual systems, interface prototyping, and web engineering. No third-party certification entries are listed on the verified live portfolio.`;
  }
  if (/(project|portfolio|client|site|oud|favola|fifth|sbl|estate|maharshi|firststage|dental|roly|heart|beginnings|complete)/.test(q)) {
    return `12 verified live websites across India, Australia, and the UAE: ${PROJECTS.map((p) => `${p.title} (${p.domain})`).join(', ')}. Open Chapter 03 or /projects to inspect details and live links.`;
  }
  if (/(testimonial|review|client feedback|chaital|ashok|bhargav)/.test(q)) {
    return `3 genuine testimonials from ${TESTIMONIALS.map((t) => `${t.author} (${t.role})`).join(', ')}. Visit Chapter 06 (Theatre of Many Voices) to read each verbatim quote.`;
  }
  if (/(blog|article|post|writing)/.test(q)) {
    return `No blog articles exist on the audited live site yet, so /blog provides the complete real publishing architecture (index, search, tags, TOC, RSS, sitemap, BlogPosting schema) without fabricated posts.`;
  }
  const matchedFaq = ALL_FAQS.find((f) =>
    f.question
      .toLowerCase()
      .split(/\W+/)
      .some((w) => w.length > 4 && q.includes(w))
  );
  if (matchedFaq) return `${matchedFaq.question} — ${matchedFaq.answer}`;

  return `I answer strictly from Dheeraj's verified portfolio records (skills, 12 live projects, 4 work roles, BSc UX Design & Dev, 3 testimonials, FAQs, and contact details). Try asking: "What companies has he worked with?" or "Which platforms does he build on?"`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { question?: string };
    const question = body.question?.trim() ?? '';
    if (!question) {
      return NextResponse.json(
        { error: 'Please ask a question.' },
        { status: 400 }
      );
    }
    return NextResponse.json({
      answer: answerFromVerifiedPortfolio(question),
      mode: 'Verified FAQ Guide (No LLM Key Configured)',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
