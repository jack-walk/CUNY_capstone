<script>
  import ArticleBody from '$lib/components/Article/ArticleBody.svelte';
  import AudioPlayer from '$lib/components/Media/AudioPlayer.svelte';
  import Image from '$lib/components/Media/Image.svelte';
  import DetailDropdown from '$lib/components/Portfolio/DetailDropdown.svelte';
  import NarrativeRail from '$lib/components/Portfolio/NarrativeRail.svelte';
  import StoryHeader from '$lib/components/Portfolio/StoryHeader.svelte';
  import VerticalVideoStack from '$lib/components/Portfolio/VerticalVideoStack.svelte';
  import WorkSamplesGrid from '$lib/components/Portfolio/WorkSamplesGrid.svelte';

  const sampleCards = [
    {
      outlet: 'The Advocate',
      title: "Men's knitting groups are helping male crafters fit in",
      href: 'https://www.advocate.com/news/culture/mens-knitting-groups-nyc',
    },
    {
      outlet: 'The Advocate',
      title: 'These Wikipedia editors are fighting to preserve queer history',
      href: 'https://www.advocate.com/news/culture/lgbtq-wikipedia-editor-conference-montreal',
    },
    {
      outlet: 'The Advocate',
      title: 'New York City giving HIV care supplies straight to communities',
      href: 'https://www.advocate.com/health/hiv/nyc-world-aids-day-initiatives',
    },
    {
      outlet: 'The Advocate',
      title: 'Interview archive tells the story of New York AIDS activism',
      href: 'https://www.advocate.com/news/culture/act-up-oral-history-project',
    },
  ];
</script>

<svelte:head>
  <title>Audio Files Portfolio | Jack Walker</title>
  <meta
    name="description"
    content="A portfolio of my coursework in Audio Files, the upper-level audio course at the CUNY Craig Newmark Graduate School of Journalism."
  />
</svelte:head>

<StoryHeader
  headline="Jack Walker vs. Audio Files"
  accentText="Audio Files"
  subheadline="Reporting. Producing. Hosting. Mingling. I really did it all."
  byline="By <strong><a href='https://jackwalker.xyz'>Jack Walker</a></strong> | December 13, 2026"
  imageSrc="/photos/jack-filter-crop.jpg"
  imageAlt="Two people in a radio studio smile at the camera."
  imageCredit="Irene Adeline Milanez"
/>

<NarrativeRail align="wide" compact={true}>
  <ArticleBody>
    <p>
      For the past four months, I’ve capped off my graduate studies as a student
      staff member on the radio news magazine <a
        href="https://www.audiofilespodcast.com/">Audio Files</a
      >. The show is part of Audio News Magazine, the uppermost course on the
      <a
        href="https://www.journalism.cuny.edu/future-students/academic-programs/specialties/audio-journalism/"
        >audio journalism track</a
      > at the Craig Newmark Graduate School of Journalism at CUNY.
    </p>

    <p>
      Taking part in the class has meant supporting the show’s operations on a
      weekly basis. I’ve reported five news stories; produced two episodes;
      coordinated a pair of on-air interviews; created seven <a
        href="https://www.instagram.com/audiofiles/">social media posts</a
      >; helped report one vox pop segment; operated our studio cameras whenever I 
      can; and hosted one episode of the show myself.
    </p>

    <p>
      Want to learn more about my work this semester? Here’s a rundown of the
      segments and production work I contributed to each of our six episodes.
    </p>
  </ArticleBody>
</NarrativeRail>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 1</h3>
  </div>
  <AudioPlayer
    src="/audio/home care workers.m4a"
    title="New York home care workers urge council to ban 24-hour shifts"
    imageSrc="/photos/home-care 2.JPG"
    imageAlt="Home care scene."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Reporter">
    <ArticleBody>
      <p>
        The start of Audio Files was tricky for me because it coincided with the
        end of
        <a href="https://jack-walk.github.io/CUNY_reuters-internship/"
          >my summer internship at Reuters</a
        >. I started small, taking as my first assignment a daybook story, or a
        shorter segment focused on event coverage.
      </p>

      <p>
        I journeyed to New York City Hall to attend a rally held by home care
        workers and their advocates. The group was calling upon the New York
        City Council and its speaker, Julie Menin, to ban agencies from
        assigning home care workers on 24-hour shifts. The worker I
        interviewed for the piece described these shifts as grueling and
        disruptive to daily life, but the city council has stalled on taking
        action against the practice.
      </p>

      <p>
        There was a learning curve to recording field sounds and thinking like
        an audio journalist again. I think this shows in the piece, because it’s
        not as sound rich as it could be. In all, this was probably my least
        favorite piece of the semester. Still, it was quite cool to dive back
        into audio reporting and air my piece, making me excited for the weeks
        ahead.
      </p>

      <p>
        (<b>P.S.</b> During our live show, I served as a camera operator! and recorded
        our hosts conducting two-way interviews. Then I made three videos for social
        using the video I shot!)
      </p>
    </ArticleBody>
  </DetailDropdown>
</section>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 2</h3>
  </div>
  <AudioPlayer
    title="Parents of New York trans kids left in the dark after hospital policy changes"
    src="/audio/gender-affirming-care.m4a"
    imageSrc="/photos/care-rally 2.JPG"
    imageAlt="A care rally in progress."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Host and reporter">
    <ArticleBody>
      <VerticalVideoStack
        src="/videos/birding.mp4"
        poster="/videos/birding-poster.jpg"
        title="A chat about birding"
        caption="Talking about BIRDS!"
        credit="Marianna Schultz"
      />

      <p>
        The stakes were raised for Show 2. It was time for me to host! Alongside
        the talented Olivia Sippel, I tested my hand at reading a script and
        interviewing guests live in the studio. I also conducted a pair of two-way
        interviews — one on upcoming New York midterm elections, and another on
        the rise of birding as a hobby among young people.
      </p>

      <p>
        As a reporter, I submitted one of the best segments I worked on this semester 
        regarding New York City’s narrowing network of gender-affirming care 
        providers for transgender youth. As a part-time reporter for the LGBTQ+ news 
        publication <a href="https://www.advocate.com/authors/jack-walker"><i>The 
          Advocate</i></a>, I had been covering this topic all year, but telling this 
          story through audio gave it a new kind of emotional weight. My 
          coverage of two rallies outside of major hospital facilities for Audio Files also spurred <a href="https://www.advocate.com/health/transgender-health/nyu-langone-protest-trans-youth">multiple</a> 
          <a href="https://www.advocate.com/health/transgender-health/nyu-langone-protest-photos">reporting</a> 
          <a href="https://www.advocate.com/politics/states/newyork-presbyterian-trans-care-protest">opportunities</a> with <i>The Advocate</i>. I also contributed a social video for the story, <a href="https://www.instagram.com/p/De-OGXJRLsh/">which performed well</a>.
      </p>

      <p>
        It would have been great to hear from trans youth directly for this piece, but we 
        came across some real resistance from parents and advocates. It was a sobering 
        reminder of the safety concerns transgender Americans and their loved ones are 
        facing right now, and made me reflect on the relationship between the news media and 
        queer youth, and the importance of serving marginalized communities like ours 
        through thoughtful and compassionate reporting — even if that means brushing up 
        against boundaries in the reporting process.
      </p>

    </ArticleBody>

    <div class="dropdown-image">
      <Image
        src="/photos/in-the-stu-2.jpeg"
        alt="Me and Olivia."
        credit="Jack Walker"
        size="full"
      />
    </div>
  </DetailDropdown>
</section>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 3</h3>
  </div>
  <AudioPlayer
    src="/audio/men-knit.m4a"
    title="Men’s knitting circles stitch new expressions of masculinity"
    imageSrc="/photos/men-knit 2.JPG"
    imageAlt="Men gathered for a knitting group."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Producer and reporter">
    <ArticleBody>
      <VerticalVideoStack
        src="/videos/knit.mp4"
        poster="/videos/knit-poster.jpg"
        title="Men knitting"
        caption="Men knitting!"
        credit="Jack Walker"
      />
      <p>
        Show 3 was probably my favorite of the semester! It featured the best piece 
        I worked on, and I also go to hold my favorite of all the roles I took on, 
        producer.
      </p>

      <p>
        For this week, I turned in a non-narrated feature about men’s knitting groups, 
        which have expanded in New York City and across the country over the years. 
        The pice also got picked up by 
        <a href="https://www.advocate.com/news/culture/mens-knitting-groups-nyc"><i>
          The Advocate</i></a>, 
          <a href="https://www.them.us/culture/mens-knitting-groups-nyc"><i>Them</i></a>, 
          and the 
          <a href="https://www.nycitynewsservice.com/2026/11/11/these-new-yorkers-worried-that-knitting-would-make-them-less-masculine-then-they-met-the-guys/">
            <i>NYCity News Service</i></a>, which was exciting. I also contributed 
            <a href="https://www.instagram.com/p/DffNzWORxa3/">a quick social media video</a> 
            for the story.
      </p>

      <p>
        I thought this was an especially strong piece, because I had so many interviews to 
        choose from that it gave the story a diversity of voices. That lended itself 
        especially well to reporting on men’s knitting groups as a widening trend, and 
        gave character to the types of people who frequent these group events. This was also 
        the first time I experimented with music in an audio piece and stacking multiple 
        voices into a single montage, which I think turned out well. I also 
        thought the story did a good job diving into the emotional significance of the 
        groups, especially for their LGBTQ+ members, despite the fun nature of the story.
      </p>

      <p>
        As producer, I helped coordinate the show in the week leading up to it and when we 
        were recording in the studio. I worked with our sound engineers to coordinate the 
        timing of segments, and maintained communication with the week’s talented hosts, 
        Rebekah Hendricks and Jasmine Washington, to keep them informed on timing and what 
        was happening behind the scenes. I really liked this role, so much so that I 
        volunteered to take it on again in Week 6!
      </p>
    </ArticleBody>
  </DetailDropdown>
</section>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 4</h3>
  </div>
  <AudioPlayer
    src="/audio/queer-wiki.m4a"
    title="These Wikipedia editors are fighting to preserve LGBTQ+ history online"
    imageSrc="/photos/baby-globe 2.jpg"
    imageAlt="A baby beside a globe."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Reporter">
    <ArticleBody>
      <p>
        For Week 4, I turned a feature about a conference of LGBTQ+ Wikipedia 
        editors and their allies in Montreal. A small group of editors took the 
        train up from New York Penn Station, and I joined them. I am a hobbyist 
        Wikipedia editor myself, so getting to attend the conference was really 
        cool. Some of the photos I took of the event were featured on the Audio Files 
        <a href="https://www.instagram.com/p/DgQCdX7I5DR/">Instagram page</a>.
      </p>

      <p>
        I think this piece could have benefited from a little more variety in 
        its nat and ambi sounds. But I felt particularly proud of my tracking 
        in this piece, and I think my voice for radio had improved a lot already 
        by this point in the semester. This was another piece that got picked up 
        by 
        <a href="https://www.advocate.com/news/culture/lgbtq-wikipedia-editor-conference-montreal"><i>The Advocate</i></a>!
      </p>
    </ArticleBody>
  </DetailDropdown>
</section>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 5</h3>
  </div>
  <AudioPlayer
    title="How this indie arcade bar in Brooklyn became a queer gaming hub"
    src="/audio/queer arcades.wav"
    imageSrc="/photos/girls-game 2.JPG"
    imageAlt="Girls at a game."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Associate producer">
    <ArticleBody>
      <VerticalVideoStack
        src="/videos/broker.mp4"
        poster="/videos/broker-poster.jpg"
        ratio="4 / 5"
        title="A chat about broker fees"
        caption="The broker fees two-way I produced!"
        credit="Jack Walker"
      />

      <p>
        I was an associate producer in Week 5, which meant pitching two-way 
        segments, booking guests and coordinating timings with our hosts and 
        producers. My two-ways focused on the proliferation of advertisements 
        <a href="https://www.nycitynewsservice.com/2026/11/12/can-ai-advertising-help-save-small-businesses/">
          generated with artificial intelligence</a> across New York City 
          restaurants, stores and small businesses, as well as real estate brokers 
          <a href="https://www.thecityreporter.nyc/2026/10/29/broker-fee-violations-apartment-hunt-tenants-fare-act/">
            illegally collecting fees</a> from prospective tenants. I think that the 
            two-ways, featuring guests Jannah Khalil and Keyian Vafai, respectively, 
            turned out well. I also made a social media video of Vafai's interview with 
            host A. Felix.
      </p>

      <p>
        As a reporter, I turned in my final feature about an indie arcade bar in 
        Brooklyn that has become a hotspot for LGBTQ+ gamers and game designers. 
        The piece was held for Week 6 due to time constraints, but it was another 
        piece I felt proud of. I was very, very experimental with the tone in the 
        piece, as you’ll hear in its first five seconds, and think it helped 
        capture the essence of this venue and the community that supports it. 
        I also liked my tracking and mixing in this piece.
      </p>

      <p>
        This piece got published in <i><a href="https://gaycitynews.com/indie-arcade-bar-brooklyn-queer-gaming-hub/">Gay City News</a></i>!
      </p>
    </ArticleBody>
  </DetailDropdown>
</section>

<section class="week-section">
  <div class="show-heading">
    <h3 class="section-header">Episode 6</h3>
  </div>
    <AudioPlayer
    title="Audio Files celebrates 15th anniversary"
    src="/audio/15th-ann-VOX-POP-01.wav"
    imageSrc="/photos/audio-files-bday.jpg"
    imageAlt="Audio Files party."
    imageCredit="Jack Walker"
  />
  <DetailDropdown label="Role" heading="Producer and reporter">
    <ArticleBody>
      <p>
        I volunteered to serve as a producer one last time for Week 6, our team's boundaries 
        episode. That meant piecing through segments held from earlier in the semester and 
        submissions from first-semester students who provided pieces for consideration from 
        their Fundamentals of Audio Journalism course. I corralled all of the final assignments
        into a script for the last show, and then directed our hosts live in the studio.
      </p>

      <p>
        As a final sidequest for myself, I turned a vox pop segment about Audio Files celebrating
        its 15th birthday. I interviewed alums of the show and our supporters about their favorite
        Audio Files memory. A quick piece but a fun one!
      </p>
    </ArticleBody>
  </DetailDropdown>
</section>

<section class="summary-section">
  <ArticleBody>
    <h3 class="section-header">Au revior, Audio Files</h3>
    <p>
      It has been a privilege to strengthen my audio reporting and production
      skills with the support of our dedicated professors, Richard Yeh and
      Reynaldo Leaños Jr., and my
      <a href="https://www.audiofilespodcast.com/2026-team/">
        talented classmates and colleagues</a
      >: A. Felix, Rebekah Hendricks, Charlotte Isidore, Amalia Nuñez-Pires,
      Laura Pellicer, Marianna Schultz, Olivia Sippel, Jasmine Washington, and
      Casey Wetherbee. Big thanks as well to our audio engineers, Chad Bernhard and 
      Amber Goldman.
    </p>

    <p>
      Taking this course has reaffirmed my interest in working in public media,
      and allowed me to explore more deeply audio production skills that I had
      only scratched the surface of in my early career. I'm excited to take all
      that I have learned into my future work as a multimedia journalist, and
      feel deep gratitude to both my university and the Audio Files team for
      showing me the way.
    </p>
  </ArticleBody>
</section>

<div class="closing-image">
  <Image
    src="/photos/group-pic.jpg"
    alt="The Audio Files class gathered together."
    credit="Irene Adeline Milanez"
    size="full"
  />
</div>

<WorkSamplesGrid sectionTitle="More from me" items={sampleCards} />

<style lang="scss">
  .week-section {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: var(--spacing-xl) auto;
    padding: var(--spacing-md);
    border: var(--border-width-thin) solid var(--color-border);
    border-radius: var(--border-radius-sm);
  }

  .week-section :global(.detail-dropdown) {
    margin-bottom: 0;
  }

  .week-section :global(.detail-body) {
    padding-bottom: 0;
  }

  .week-section :global(.article-body > :last-child) {
    margin-bottom: 0;
  }

  .dropdown-image {
    max-width: 30rem;
    margin: 0 auto;
    padding-top: var(--spacing-lg);
  }

  .dropdown-image :global(.image-figure) {
    margin: 0;
  }

  .summary-section {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: var(--spacing-xl) auto;
  }

  .week-section h3,
  .summary-section h3 {
    margin-bottom: var(--spacing-xs);
    color: var(--color-text);
    font-family: var(--font-sans);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
  }

  .show-heading h3 {
    margin-bottom: 0;
    color: #000000;
  }

  .closing-image {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: var(--spacing-xl) auto;
  }

  :global(.work-samples) {
    margin-top: 4rem !important;
    margin-bottom: 4rem !important;
  }

  .week-section :global(.video-stack-rail[data-has-content='true']),
  .summary-section :global(.video-stack-rail[data-has-content='true']) {
    width: 100%;
  }
</style>
