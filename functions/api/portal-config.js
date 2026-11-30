/* Cloudflare Pages Function: GET /api/portal-config
   Returns student portal session data (recordings, presentations, mindmaps)
   only after verifying the user's Supabase auth token and approved status. */

export async function onRequestGet(context) {
  const { SUPABASE_URL, SUPABASE_ANON_KEY, DASHBOARD_PASSWORD } = context.env;

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return new Response(JSON.stringify({ error: "Supabase not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }

  const authHeader = context.request.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (!token) {
    return new Response(JSON.stringify({ error: "No auth token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const userRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { "Authorization": `Bearer ${token}`, "apikey": SUPABASE_ANON_KEY }
    });
    if (!userRes.ok) {
      return new Response(JSON.stringify({ error: "Invalid token" }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    const user = await userRes.json();

    let profiles = [];
    let selectFields = "approved,access_levels,full_name";
    let profileRes = await fetch(
      `${SUPABASE_URL}/rest/v1/student_profiles?id=eq.${user.id}&select=${selectFields}&limit=1`,
      { headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}`, "Prefer": "return=representation" } }
    );

    // If the access_levels column hasn't been added to the DB yet (older schema),
    // retry without it so the portal keeps working (A1 stays available).
    if (profileRes.status === 400 || profileRes.status === 422) {
      selectFields = "approved,full_name";
      profileRes = await fetch(
        `${SUPABASE_URL}/rest/v1/student_profiles?id=eq.${user.id}&select=${selectFields}&limit=1`,
        { headers: { "apikey": SUPABASE_ANON_KEY, "Authorization": `Bearer ${SUPABASE_ANON_KEY}`, "Prefer": "return=representation" } }
      );
    }
    if (!profileRes.ok) {
      return new Response(JSON.stringify({ error: "Could not load profile" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    profiles = await profileRes.json();
    if (!profiles.length || profiles[0].approved !== true) {
      return new Response(JSON.stringify({ error: "Not approved" }), {
        status: 403,
        headers: { "Content-Type": "application/json" }
      });
    }
    const profile = profiles[0];
    const accessLevels = Array.isArray(profile.access_levels) && profile.access_levels.length
      ? profile.access_levels
      : ["A1"];

    const sessions = [
      { unit: 1,  title: "Unit 1",  homeworkPage: 14,  recording: "https://t.me/c/4428371838/4", presentation: "https://canva.link/aoazz9v0qv200o6", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/58d8eef5-57f5-4a3a-86e2-50d815a9058f?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 2,  title: "Unit 2",  homeworkPage: 22,  recording: "https://t.me/c/4428371838/6", presentation: "https://canva.link/30qh10jgrca64d5", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/17268c82-010b-4c7a-a52b-64cf77c30fa9?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 3,  title: "Unit 3",  homeworkPage: 30,  recording: "https://t.me/c/4428371838/8", presentation: "https://canva.link/kx582x524amccoz", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/871477c9-a045-4735-ba69-9f7407c943cb?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 4,  title: "Unit 4",  homeworkPage: 38,  recording: "https://t.me/c/4428371838/9", presentation: "https://canva.link/rwsl8v49xsz9vha", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/1d947df0-778d-43dc-a5bd-156699ff8954?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 5,  title: "Unit 5",  homeworkPage: 46,  recording: "https://t.me/c/4428371838/10", presentation: "https://canva.link/n5wpabu5p9g4mqp", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/bfaef4be-4017-4413-9b22-2e7354708b20?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 6,  title: "Unit 6",  homeworkPage: 54,  recording: "https://t.me/c/4428371838/11", presentation: "https://canva.link/lxy7cxayec8ggv7", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/dbe51f40-c2b0-4b98-a48d-7409745809f2?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 7,  title: "Unit 7",  homeworkPage: 62,  recording: "https://t.me/c/4428371838/13", presentation: "https://canva.link/6dvi5mlm01cqa0c", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/052c7e63-889a-4e4d-9e21-805eac70de16?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 8,  title: "Unit 8",  homeworkPage: 70,  recording: "https://t.me/c/4428371838/14", presentation: "https://canva.link/rr1amv20zpz3zs5", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/ba904976-00c3-4a2a-b3fa-6b4daf0d14f4?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 9,  title: "Unit 9",  homeworkPage: 78,  recording: "https://t.me/c/4428371838/15", presentation: "https://canva.link/c7m2f33w5ir1s8u", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/0a30dc6d-2962-4a8e-a3b2-cbc109229da1?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 10, title: "Unit 10", homeworkPage: 86,  recording: "https://t.me/c/4428371838/16", presentation: "https://canva.link/22f988kxxb6pqhv", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/2b1c106a-8359-42a7-ba9b-e82745c7ff15?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 11, title: "Unit 11", homeworkPage: 94,  recording: "https://t.me/c/4428371838/17", presentation: "https://canva.link/kxtkqlr4qbcgy6l", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/4b8c18b9-1e67-4f91-9d24-7d941b8090ad?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" },
      { unit: 12, title: "Unit 12", homeworkPage: 102, recording: "https://t.me/c/4428371838/18", presentation: "https://canva.link/ht1sqdafrtoy3fm", mindmap: "https://notebooklm.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/5de465b0-57be-4895-ad39-84a668636d4d?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_" }
    ];

    const revisions = [
      { unit: 1, title: "Revision Session 1", link: "https://t.me/c/4428371838/19" },
      { unit: 2, title: "Revision Session 2", link: "https://t.me/c/4428371838/20" },
      { unit: 3, title: "Revision Session 3", link: "https://t.me/c/4428371838/21" }
    ];

    /* ============================================================
       NEXT LEVEL — A2
       - 22 session recordings (Sessions tab)
       - 22 session resources (Presentations · Mind Maps tabs)
       - 12 units/levels (Homework tab)

       Sessions 1–22 are available and fully completed.
       Session 14 has TWO recordings (recording + recording2).
       ============================================================ */
    const a2Sessions = Array.from({ length: 22 }, (_, i) => {
      const n = i + 1;
      return { unit: n, title: "Session " + n, homeworkPage: 0, recording: "", presentation: "", mindmap: "" };
    });

    a2Sessions[0].recording = "https://t.me/c/4299575479/3";
    a2Sessions[1].recording = "https://t.me/c/4299575479/4";
    a2Sessions[2].recording = "https://t.me/c/4299575479/5";
    a2Sessions[3].recording = "https://t.me/c/4299575479/6";
    a2Sessions[4].recording = "https://t.me/c/4299575479/7";
    a2Sessions[5].recording = "https://t.me/c/4299575479/8";
    a2Sessions[6].recording = "https://t.me/c/4299575479/9";
    a2Sessions[7].recording = "https://t.me/c/4299575479/10";
    a2Sessions[8].recording = "https://t.me/c/4299575479/11";
    a2Sessions[9].recording = "https://t.me/c/4299575479/12";
    a2Sessions[10].recording = "https://t.me/c/4299575479/13";
    a2Sessions[11].recording = "https://t.me/c/4299575479/14";
    a2Sessions[12].recording = "https://t.me/c/4299575479/15";
    a2Sessions[13].recording = "https://t.me/c/4299575479/16";
    a2Sessions[13].recording2 = "https://t.me/c/4299575479/17";
    a2Sessions[14].recording = "https://t.me/c/4299575479/18";
    a2Sessions[15].recording = "https://t.me/c/4299575479/19";
    a2Sessions[16].recording = "https://t.me/c/4299575479/20";
    a2Sessions[17].recording = "https://t.me/c/4299575479/21";
    a2Sessions[18].recording = "https://t.me/c/4299575479/22";
    a2Sessions[19].recording = "https://t.me/c/4299575479/23";
    a2Sessions[20].recording = "https://t.me/c/4299575479/24";
    a2Sessions[21].recording = "https://t.me/c/4299575479/25";

    a2Sessions[0].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/9288bb99-578c-4720-a710-8354cfd99ea6?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[0].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/c19da8ee-9c3c-48a4-8930-a62e7806dbfc?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[1].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/e3c78c95-7e27-4542-9b2e-6337ffbbb56a?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[1].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/efe978af-c28d-48da-9792-287fb65cd5d2?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[2].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/95a94dbe-8fb0-4439-a105-632cfc85ad35?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[2].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/24cd89c4-3e8c-43e5-87cc-ce3b4ee80473?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[3].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/8bdb06f0-bb6d-4f7a-9cec-884a1c10d3fb?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[3].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/031d8679-018c-438e-b38b-94c1dde77dcd?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[4].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/6848d3d0-f63c-4a0c-86d0-7fd3d5ff50af?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[4].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/12b1cbbf-2d19-4c4c-ba2a-6f91fa68262b?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[5].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/75bfcde6-fc6d-4cfa-8746-2a171d40dedf?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[5].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/0427f739-92c2-4cdd-8431-fdb71770e884?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[6].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/a1009ccf-2c16-48de-a0d5-5ff261cff8f1?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[6].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/e4523279-4f2e-4093-902d-6033567289c6?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[7].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/db75166d-2d9e-4b30-bb5c-b2d4d0030de5?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[7].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/2dc618e2-1811-43b3-bb6a-a27dbbf2eedb?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[8].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/4accf053-cc47-4247-9d9c-142003b7badf?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[8].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/22c582fd-80a0-4ae0-ab3f-0eb73da5bb47?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[9].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/84abd554-6230-43d9-8814-519656ffaf12?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[9].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/cc048bd5-596a-410c-a63a-d574a2304239?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[10].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/4998e986-3bee-47e9-9086-cdbe36374736?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[10].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/26f19758-f6bb-48a0-9462-c74d29b8b553?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[11].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/854fac44-a312-4fef-a360-198469f3fbee?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[11].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/dfacf2ab-b218-431b-9d84-6d57f93cb8ac?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[12].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/7867da2e-3317-4f3d-8320-d355759d0305?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[12].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/c8fd01f3-0539-4626-a27d-78ce7c9aa848?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[13].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/9fdddafb-f428-4977-be8f-7047d7d200b5?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[13].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/4551d652-b0df-483f-ba9c-ea4be3f969a4?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[14].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/14df4064-1ce3-4b0f-9905-bf8b66e8cd9b?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[14].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/39476380-2f00-4645-92e3-186292c41c51?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[15].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/6360e96f-50ae-468b-ba7f-d2c9ec191e92?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[15].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/9beb67a1-438b-497e-bf91-063a2b3b6dd9?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[16].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/85e73081-ba8d-4d16-ae30-d2a9d4fe92f9?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[16].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/19fde7e3-c4df-4d4b-90c0-91251dd5d2a5?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[17].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/a41a97a6-b79f-4ec8-93c0-2ce86d2fac29?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[17].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/e85c081e-9c6b-4989-a4a3-eac87dac5853?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[18].presentation = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/b654458d-3b7c-408f-8c24-88123abce066?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[18].mindmap = "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/b8e5a282-a086-4724-aaf7-28e2c43c15c5?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_";
    a2Sessions[19].presentation = "https://notebooklm.link.google/h40xFOawHmc8";
    a2Sessions[19].mindmap = "https://notebooklm.link.google/4CtSkvzengQQ";
    a2Sessions[20].presentation = "https://notebooklm.link.google/IoCqSIPT8nOP";
    a2Sessions[20].mindmap = "https://notebooklm.link.google/GbUE1weSDK0r";
    a2Sessions[21].presentation = "https://notebooklm.link.google/KGs6H5ztQXUJ";
    a2Sessions[21].mindmap = "https://notebooklm.link.google/G9C0dRXun7pR";

    const homeworkPages = [18, 28, 38, 48, 58, 68, 78, 88, 98, 108, 118, 128];
    const a2Units = Array.from({ length: 12 }, (_, i) => {
      const n = i + 1;
      return { unit: n, title: "Unit " + n, homeworkPage: homeworkPages[i], presentation: "", mindmap: "" };
    });

    const a2Revisions = [
      {
        unit: 1,
        title: "A2 — IN, ON & AT",
        description: "Prepositions of Time and Place",
        video: "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/155d9b54-6042-437f-acde-1ebfcb6de702?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_",
        presentation: "https://notebook.google.com/notebook/86ef7e63-0606-44ac-b4a6-635b7e7def32/artifact/fe96f3de-12a9-4fef-a80a-4d6d71e29ace?utm_source=nlm_web_share&utm_medium=google_oo&utm_campaign=art_share_1&utm_content=&utm_smc=nlm_web_share_google_oo_art_share_1_"
      },
      {
        unit: 2,
        title: "Session 23 — Master Revision",
        description: "Comprehensive A2 Level Review",
        video: "https://t.me/c/4299575479/26",
        presentation: "https://notebooklm.link.google/FX2s1aTcLR6g"
      }
    ];

    const a2 = {
      sessions: a2Sessions,   // 22 sessions
      units: a2Units,         // 12 levels
      revisions: a2Revisions,
      telegramChannel: "https://t.me/+pXja5Af9U5gzYWQ0",
      studentBook: "https://drive.google.com/file/d/1k35CtU-W1U0rolUeu-8oVbKwlmVdoH2Z/view?fbclid=IwY2xjawV2BcRleHRuA2FlbQIxMABwZG9mBWJyaWQRMWxkMTlpM0dUMlU3VUtWTWVzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfPTR3WrnkmVK2vY3Q1cWA9sX4zhOn90WALuozF19WTNZTfNszrXzYAumMLtM_aem_clZ015O_Qvw9BUiXsb0ZjQ",
      // A2 tests live in js/tests-data.js (Units 1–4 and Units 4–8 cumulative tests).
      hasTests: true,
      hasHomework: true
    };

    const studentBook = "https://drive.google.com/file/d/1aiTS73qcDJshYVYP8jx4IXGxghP2vGDy/view";
    return new Response(JSON.stringify({ sessions, revisions, access: accessLevels, studentBook, a2 }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
