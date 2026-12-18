<script>
  import ArticleBody from '$lib/components/Article/ArticleBody.svelte';
  import FreeHeader from '$lib/components/Article/FreeHeader.svelte';
  import PageBreak from '$lib/components/Article/PageBreak.svelte';
  import QuoteBlock from '$lib/components/Article/QuoteBlock.svelte';
  import QuoteBlockNoPhoto from '$lib/components/Article/QuoteBlockNoPhoto.svelte';
  import InlineImage from '$lib/components/Article/InlineImage.svelte';
  import MethodologyButton from '$lib/components/Article/MethodologyButton.svelte';
  import CreditsButton from '$lib/components/Article/CreditsButton.svelte';
  import Scrollama from '$lib/components/Compositions/Scrollama.svelte';

  // Scrollama stages: 1) stage1 image, 2) video, 3-6) stage11 hold
  const scrollamaImages = [
    { src: '/photos/scrollama/stage1.png', alt: 'Scrollama stage 1' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
    { src: '/photos/scrollama/stage11.png', alt: 'Scrollama stage 11' },
  ];

  let showPanel = $state(''); // 'methodology', 'credits', 'author', or ''
  let methodologyRef = $state(null);
  let creditsRef = $state(null);
  let authorRef = $state(null);

  const toggleMethodology = () => {
    if (showPanel === 'methodology') {
      // Closing: hide immediately, then scroll up smoothly
      showPanel = '';
      setTimeout(() => {
        const pageFooter = document.querySelector('.page-footer');
        pageFooter?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 0);
    } else {
      // Opening: show first, then scroll down
      showPanel = 'methodology';
      setTimeout(() => methodologyRef?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  };

  const toggleCredits = () => {
    if (showPanel === 'credits') {
      // Closing: hide immediately, then scroll up smoothly
      showPanel = '';
      setTimeout(() => {
        const pageFooter = document.querySelector('.page-footer');
        pageFooter?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 0);
    } else {
      // Opening: show first, then scroll down
      showPanel = 'credits';
      setTimeout(() => creditsRef?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  };

  const toggleAboutAuthor = () => {
    if (showPanel === 'author') {
      // Closing: hide immediately, then scroll up smoothly
      showPanel = '';
      setTimeout(() => {
        const pageFooter = document.querySelector('.page-footer');
        pageFooter?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 0);
    } else {
      // Opening: show first, then scroll down
      showPanel = 'author';
      setTimeout(() => authorRef?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  };

  // Initialize Datawrapper chart message listener
  if (typeof window !== 'undefined') {
    (function () {
      function e() {
        window.addEventListener(`message`, function (e) {
          if (e.data[`datawrapper-height`] !== void 0) {
            var t = document.querySelectorAll(`iframe`);
            for (var n in e.data[`datawrapper-height`])
              for (var r = 0, i; (i = t[r]); r++)
                if (i.contentWindow === e.source) {
                  var a = e.data[`datawrapper-height`][n] + `px`;
                  i.style.height = a;
                }
          }
        });
      }
      e();
    })();
  }
</script>

<svelte:head>
  <title>Captions Closed</title>
  <meta
    name="description"
    content="Jack Walker's capstone project for the CUNY Craig Newmark Graduate School of Journalism."
  />
</svelte:head>

<Scrollama
  images={scrollamaImages}
  stepOneVideo="/photos/scrollama/screen-animation_draft.mp4"
  videoStepIndex={1}
/>

<FreeHeader
  imageSrc="/photos/dickie-1.jpeg"
  imageAlt="On a city street, person waits in line at the ticket counter outside of a movie theater."
  imageCaption="Dickie Hearts waits in line at the IFC Center, a movie theater in the West Village."
  imageCredit="(Photo by Jack Walker)"
  subtitle="New York City's three biggest movie theater chains <strong>skipped one-third</strong> of the captioned screenings legally required of them between Nov. 20 and Dec. 17."
/>

<ArticleBody>
  <p class="article-byline">
    By <strong><a href="https://jackwalker.xyz">Jack Walker</a></strong> | Dec. 21,
    2026
  </p>

  <p>
    Dickie Hearts thinks of movie theaters fondly: concession stands, plush
    seats, and the buzz of a blockbuster. But, as a Deaf man, his moviegoing
    experience is rarely so picturesque. Hearts typically picks from a shorter
    list of films where captions appear on screen. Even then, he worries he
    might need to remind the staff to turn the caption setting on.
  </p>

  <p>
    "It can take such mental preparation in case they say no, which is what I'm
    so used to my whole life as a Deaf man," said Hearts, an actor and college
    instructor living in the West Village by way of Queens. "I want to be in
    that communal movie theater experience. I feel excluded."
  </p>

  <p>
    Five years ago, the New York City Council moved to address concerns like
    these. The council adopted a law that requires theaters to provide captions
    on screen for about one-fourth of their screenings. But an investigation
    from the Craig Newmark Graduate School of Journalism at CUNY has found that
    the city's three biggest theater companies regularly fall short of the
    requirement.
  </p>

  <p>
    For three weeks, we monitored showtime data across all 27 movie theaters
    that Alamo Drafthouse, AMC Theatres and Regal Cinemas operate in New York
    City. Each theater held some captioned screenings, but not enough to meet
    the standards of the law. While the city can fine theaters for
    noncompliance, it has done so just a handful of times, allowing violations
    to continue without consequence.
  </p>

  <PageBreak />

  <InlineImage
    src="/photos/amc-1.jpeg"
    alt="Inside an AMC theater"
    caption="The interior of AMC Empire 25, located near Times Square."
    credit="(Photo by Jack Walker)"
  />

  <PageBreak />

  <h3 class="section-header">The case for captions</h3>

  <p>
    Open captioning is a term that describes the subtitles and descriptions of
    sound and music that appear at the bottom of screens during movies. When
    film distributors send movie files to theaters, the industry standard is to
    provide caption files at no extra cost. "They just click a button. It's not
    a hardship," Helen Rosenthal, the former city council member who sponsored
    the law, said in reference to theaters showing captions. "I don't see the
    downside."
  </p>

  <p>
    For this investigation, we spoke with eight Deaf and hard of hearing New
    Yorkers in both English and American Sign Language. All eight agreed they
    prefer to watch movies when captions appear on screen. Several described
    other types of adaptive technology — like small screens that mount in
    cupholders and caption-enabled glasses — as onerous and distracting. Plus,
    the availability of this tech depends on staff members remembering to keep
    devices charged and clean.
  </p>

  <p>
    "Open captioning just makes the experience of going to the movies a lot
    easier," said Delia Preston, a Deaf museum worker who lives in Prospect
    Lefferts Garden. "I get to just go to the movies without prior planning."
  </p>
</ArticleBody>

<PageBreak />

<QuoteBlock
  quote="I just want to experience the same thing that hearing people experience. Captions are a way to ensure that I’m on the same page as everyone else."
  attribution="— Delia Preston, a Deaf museum worker who lives in Prospect Lefferts Garden."
  imageSrc="/photos/delia-1.jpeg"
  imageAlt="A person stands in a city street."
  imageAlign="left"
/>

<PageBreak />


<QuoteBlock
  quote="You don't have to strain to try to hear. You can hear what you hear, but then you also have it written in front of you. It just makes it so relaxing."
  attribution="— Vivian Oliver, a retired social worker living in Midtown who has hearing loss."
  imageSrc="/photos/vivian-1.jpeg"
  imageAlt="Two women, one older and one younger, sit on a couch and flip through a book."
  imageAlign="right"
/>

<PageBreak />

<ArticleBody>
  <p>
    The city's open caption law took effect in May 2022. For a film shown four
    times in a week, the law requires at least 25% of screenings to feature open
    captions. For all other screenings, theaters still must provide some form of
    caption technology under the Americans with Disabilities Act. Theaters
    aren't required to show more than four captions screenings of a single title
    each week. Films distributed without caption files are exempt, and so are
    theaters with fewer than 10 screenings per week.
  </p>

  <p>
    But the law also requires captioned screenings to be held at different times
    of day, and advertised clearly on theater websites. The push for the law
    came after disability advocates won a 2010 federal lawsuit requiring movie
    theaters to provide caption services. The victory inspired a group of local
    advocates like Jerry Bergman, an Upper West Side resident and member of the
    Hearing Loss Association of America, to push for those captions to
    specifically appear on screen. They contacted Rosenthal, got the legislation
    drafted, and called for its passage.
  </p>

  <p>
    The group was "delighted that we could find a showtime and see a movie the
    way it was meant to be seen," Bergman said. "On the big screen, with
    captions right there."
  </p>
</ArticleBody>

<PageBreak />

<QuoteBlockNoPhoto
  quote="It's only to the benefit of theaters to have open captions, because it brings in a whole community of people who otherwise wouldn't be going to the movies."
  attribution="— Margery Nathanson, a designer with cochlear implants living in Chelsea."
/>

<PageBreak />

<ArticleBody>
  <h3 class="section-header">Gaps in adherence</h3>

  <p>
    Even with a law on the books, getting captions on New York City movie
    screens has come with hurdles. Theater companies previously voiced concern
    that mandatory captions would reduce turnout from hearing customers, as Ryan
    Kailath previously reported for Gothamist. Several theaters shirked the
    policy in its initial years, spurring outcry from advocates, Kailath
    reported. Despite this, Jeff Delauter with Film at Lincoln Center told
    Gothamist that implementing the law was "surprisingly smooth" for theaters,
    with little pushback from customers.
  </p>

  <p>
    Representatives for Alamo, AMC and Regal did not return requests for comment
    on this story regarding whether captions have impacted on their bottom line.
    But problems still remain. Multiple residents interviewed for this story
    said some showtimes advertised as open captioned online do not actually have
    captions when they arrive at the theater. "You pay, buy the ticket, go
    upstairs to the theater, and discover that they're not working and have to
    come down and complain," said Jonathan Taylor, a member of the HLAA from the
    Upper West Side. "That was not a good experience, and it would have been so
    simple."
  </p>
</ArticleBody>

<PageBreak />

<QuoteBlock
  quote="When I was a child, open captioned movies were few and far between. I remember going to see Jurassic Park, but no captions were available in 1993. I mostly watched the action [of the film]."
  attribution="— Dr. Joseph Santini, superintendent of the New York School for the Deaf, who is Deaf."
  imageSrc="/photos/joseph-1.jpeg"
  imageAlt="A person seated at a desk smiles toward the camera."
  imageAlign="right"
/>

<PageBreak />

<QuoteBlock
  quote="If a movie theater isn’t following the requirement to open caption screenings, I would feel very frustrated. That makes the movie watching experience inaccessible."
  attribution="— Brian Mak, a hard of hearing museum worker from the Upper West Side."
  imageSrc="/photos/brian-1.jpeg"
  imageAlt="A person takes notes at a desk."
  imageAlign="left"
/>

<PageBreak />

<ArticleBody>
  <p>
    We monitored online showtime data every morning from Nov. 20 to Dec. 11, and
    found that theaters run by Alamo, AMC and Regal regularly miss the mark on
    open caption services. Together, the three chains only provide open captions
    for about two in every three screenings the city law requires. Alamo fell
    the shortest, providing just 51% of its required screenings. AMC and Regal
    provided 69% and 68% of required screenings, respectively.
  </p>

  <p>
    In our three-week span, the 27 theaters showed more than 25,000 film
    screenings total. About 2,300, or 9%, of those films were shown with
    captions. That number might seem high, but so is the number of Americans
    with hearing loss. About 13% of Americans ages 12 and up have some amount of
    hearing loss in both ears, according to the National Institutes of Health.
  </p>
  
  <p>
    The 27 theaters held 735 showings of Avengers: Doomsday on its opening day,
    Dec. 17. Just 2 of those showings were open captioned. Similar trends held
    true for other blockbusters, like The Hunger Games: Sunrise on the Reaping,
    which had just 5 of 406 opening-day screenings open captioned, and Disney's
    Hexed, which had just 9 of 158 open captioned. Theaters are not legally
    required to provide captioned screenings on opening day, just within the
    same week, but this trend makes it harder for Deaf and hard of hearing
    residents to be part of the opening day rush.
  </p>

  <p>
    These numbers are based on a Friday to Thursday film cycle, which mirrors
    the days of the week when theaters normally swap their roster of films. But
    the same trend was true no matter what day of the week came first in our
    analysis: All three chains fell short.
  </p>
</ArticleBody>

<!-- Datawrapper Chart -->
<PageBreak />
<div class="datawrapper-container">
  <figure class="datawrapper-figure">
    <iframe
      title="New York theaters are falling short on captioned films"
      aria-label="Bullet Bars"
      id="datawrapper-chart-M4rkY/2/"
      src="https://datawrapper.dwcdn.net/M4rkY/1/"
      scrolling="no"
      frameborder="0"
      style="width: 0; min-width: 100% !important; border: none;"
      height="510"
      data-external="1"
    ></iframe>
  </figure>
</div>
<PageBreak />

<ArticleBody>
  <h3 class="section-header">A city law, underenforced</h3>

  <p>
    The city can fine theaters that do not comply with the law, but rarely does
    so. Under the law, the Department of Consumer and Worker Protection, or
    DCWP, is eligible to charge violators for noncompliance. Theaters can then
    settle with the department and agree to pay a fine, or argue their case
    before the city's Office of Administrative Trials and Hearings, or OATH.
    Alamo, AMC and Regal have never been fined by the city for noncompliance.
  </p>

  <p>
    The DCWP has fined four theaters since 2022, according to a spokesperson:
    H&K Cinema, Williamsburg Cinema, Kew Gardens Cinemas and Atrium Cinema. The
    spokesperson did not specify when the fines were issued, or how much the
    theaters were required to pay. All four of the theaters agreed to pay the
    fines without OATH hearings, and no movie theater has yet sat for an OATH
    hearing over the open caption law, according to Marisa Senigo, a
    spokesperson for the agency.
  </p>
</ArticleBody>

<PageBreak />

<QuoteBlockNoPhoto
  quote="Right now, it's just a system that's based on the cinema's side on doing the right thing. And on our trusting."
  attribution="— Jerry Bergman, a hard of hearing resident of the Upper West Side and member of the Hearing Loss Association of America."
/>

<PageBreak />

<ArticleBody>
  <p>
    Since 2022, the DCWP has also investigated but dropped charges against three
    other theaters, and has one investigation against a theater still pending,
    the spokesperson wrote in an email statement. When a theater is in
    violation, the DCWP generally charges theaters for every individual title
    they did not provide open captions for in that period. The department can
    charge theaters $375 the first time they are found to be in violation, $450
    the second time, and $500 for each subsequent time, per Title 20 of the
    city's Administrative Code.
  </p>

  <p>
    Theaters are required to maintain records that show their adherence to the
    city's law for three years. But the law does not specify that the theaters
    must provide these documents to any city agency for audits. Rosenthal, the
    former city council member who sponsored the legislation, said the law
    hinges upon residents reporting violations when they occur. A plain-language
    version of the law posted to the Mayor's Office of Media and Entertainment
    website tells residents to report violations of the law to the city's 311
    service line.
  </p>
</ArticleBody>

<PageBreak />

<QuoteBlock
  quote="I want to be in that communal movie theater experience. I feel excluded."
  attribution="— Dickie Hearts, a Deaf actor and ASL instructor originally from Queens."
  imageSrc="/photos/dickie-3.JPG"
  imageAlt="A man standing outside of a movie theater holds up the ASL sign for 'I love you.'"
  imageAlign="right"
/>

<PageBreak />

<QuoteBlock
  quote="Captions benefit everyone, even people with normal hearing. People understand more, they retain more, and people are used to it on the television now."
  attribution="— Dr. Jonathan Taylor, a psychologist and musician from the Upper West Side who is hard of hearing."
  imageSrc="/photos/jonathan-1.jpeg"
  imageAlt="A man seated at his desk smiles."
  imageAlign="left"
/>

<PageBreak />

<ArticleBody>
  <p>
    But the city has only ever recorded 13 open caption-related 311 complaints,
    according to its public 311 dataset. For Deaf and hard of hearing
    moviegoers, it can already feel laborious to go to the movies. Having to
    monitor theaters to ensure they are complying with the law feels like an
    added onus, Bergman said. But because the city does not audit theaters for
    their open caption records, the city law hinges upon residents raising
    complaints, according to a representative for the New York City Council's
    central staff.
  </p>

  <p>
    To change enforcement of the law — like changing reporting requirements
    around the records — the city council would generally hold an oversight
    hearing, which would typically be sparked by a complaint from residents, the
    city council representative said. "The situation underscores the reality
    that people with disabilities, by and large, can't rely on laws to provide
    the accommodations they need," Bergman said. "They have to be active and
    vocal in asserting their rights under law."
  </p>

  <p>
    Despite the gaps in adherence, improvements have been made. Dr. Joseph
    Santini remembers growing up as a Deaf child in New York City back when no
    theaters displayed any captions. It is a completely different story today,
    he said. Santini, who is principal of the New York School for the Deaf in
    Westchester County, said Deaf students today often get the chance to go to
    movie theaters, and can more easily find captioned screenings to watch with
    hearing family members or friends than when he was a child.
  </p>
</ArticleBody>

<PageBreak />

  <InlineImage
  src="/photos/regal-1.jpeg"
  alt="Regal Cinemas theater exterior"
  caption="Regal Cinemas."
  credit="Jack Walker/CUNY"
  />

<PageBreak />

<ArticleBody>
  <p>
    Advocates like Bergman and Taylor want to see the push for open captions
    expanded, too. They have called upon state lawmakers to introduce a
    statewide version of the bill. A pair of statewide bills were introduced in
    the statehouse during the 2025-26 legislative session, but neither were ever
    taken onto the floor for a vote.
  </p>

  <p>
    New York Sen. Nathalia Fernandez, a Democrat representing Westchester County
    and the Bronx, introduced the Senate version of the bill, and said she would
    be interested in reintroducing a version of the bill in the new legislative
    session beginning January 2027. But Fernandez said she does not have
    specific plans to change enforcement of New York City's local law, and is
    wary of imposing steeper fines or requirements on movie theaters themselves.
    She said many theaters are financially struggling right now, and she does
    not want to worsen the situation.
  </p>

  <p>
    "I don't think enforcement should be crippling like with fines or anything
    because we understand that our our movie theaters are really trying to
    thrive," Fernandez said. "Let's look further at how we can assist movie
    theaters in providing this service of captioned films." But Hearts, the
    actor from Queens, said the ordeal of going to the movies as the law
    currently stands can feel emotionally exhausting.
  </p>

  <p>
    "Even if the app states that the film is open captioned, every single time I
    go to the movies, I always ask if the open captioning is on," Hearts said.
    "Maybe it's PTSD. But I have to double-check to make sure."
  </p>
</ArticleBody>

<div class="page-footer">
  <div class="button-group">
    <MethodologyButton onClick={toggleMethodology} />
    <CreditsButton onClick={toggleCredits} />
    <button class="about-author-button" onclick={toggleAboutAuthor}>
      About the author
    </button>
  </div>

  {#if showPanel === 'methodology'}
    <div class="footer-panel" bind:this={methodologyRef}>
      <h3>Methodology</h3>

      <p>
        <b>Header.</b>
      </p>
      
      <br>
      <p>
        Tktk.
      </p>

      <br>
      <p>
        <b>Header.</b>
      </p>
      
      <br>
      <p>
        Tktk.
      </p>
    </div>
  {/if}

  {#if showPanel === 'credits'}
    <div class="footer-panel" bind:this={creditsRef}>
      <h3>Credits</h3>

      <p>
        <b>Editorial support</b>
      </p>
      
      <br>
      <p>
        I am immensely grateful to Jesús Chapa Malacara, a data coach at the Craig Newmark 
        Graduate School of Journalism, for all of his support on this project. I would also 
        like to thank Lylla Younes, my capstone advisor, for her support.
      </p>

      <br>
      <p>
        <b>Media</b>
      </p>
      
      <br>
      <p>
        All of the photographs, illustrations and data 
        visualizations in this project are made by the author, Jack Walker.
      </p>
    </div>
  {/if}

  {#if showPanel === 'author'}
    <div class="footer-panel" bind:this={authorRef}>
      <h3>About the author</h3>

      <p>
        <b>Jack Walker is a data journalist based in Brooklyn.</b>
      </p>
      
      <br>
      <p>
        He produced this story as a capstone project for his M.A. in journalism at 
        the Craig Newmark Graduate School of Journalism at CUNY.
      </p>

      <br>
      <p>
        Jack's work has been featured in outlets like Reuters, WNYC, The Advocate, 
        Them, Pittsburgh's Public Source and West Virginia Public Broadcasting.
      </p>

      <br>
      <p>
        Jack is originally from rural Maryland. Before moving to New York, he spent 
        two years working as a daily news reporter in West Virginia.
      </p>
      <br>
      
      <br>
      <figure class="author-panel-figure">
        <img
          src="/photos/jack-2.jpeg"
          alt="Jack Walker"
        />
        <figcaption class="author-panel-credit">(Photo by Irene Adeline Milanez)</figcaption>
      </figure>
    </div>
  {/if}
</div>

<style lang="scss">
  @use '$lib/styles' as *;

  :global(main) {
    padding: calc(var(--spacing-xxl) + 30px) 0 calc(var(--spacing-xxxl) + 20px) 0;
  }

  .page-footer {
    width: min(100% - (var(--spacing-md) * 2), 65ch);
    margin: var(--spacing-xxl) auto 0;
    padding-top: var(--spacing-xl);
    padding-bottom: var(--spacing-xxl);
    border-top: var(--border-width-thin) solid var(--color-border);
  }

  .datawrapper-container {
    width: calc(100% - 48px);
    max-width: 65ch;
    margin: var(--spacing-xs) auto;
    padding: 0;
  }

  .datawrapper-figure {
    margin: 0;
    padding: 0;
  }

  .article-byline {
    font-family: Montserrat, sans-serif;
    font-size: 17px;
    color: #666;
    margin: 0 0 var(--spacing-md) 0;
    padding: 0;
    letter-spacing: 0.05em;
    line-height: 1.6;
  }

  .article-byline :global(a) {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .article-byline :global(a:hover),
  .article-byline :global(a:focus-visible) {
    color: var(--color-accent);
  }

  .button-group {
    display: flex;
    gap: var(--spacing-md);
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .about-author-button {
    font-family: var(--font-display);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
    padding: var(--spacing-sm) var(--spacing-md);
    border: var(--border-width-thin) solid var(--color-accent);
    background-color: transparent;
    color: var(--color-accent);
    cursor: pointer;
    border-radius: var(--border-radius-sm);
    transition: all 0.2s ease;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
  }

  .about-author-button:hover,
  .about-author-button:focus-visible {
    background-color: var(--color-accent);
    color: var(--color-white);
  }

  .about-author-button:active {
    transform: scale(0.98);
  }

  .footer-panel {
    margin-top: var(--spacing-lg);
    padding: var(--spacing-lg);
    background-color: var(--color-white);
    border: var(--border-width-thin) solid #661E22;
    border-left: var(--border-width-accent) solid #661E22;
    border-radius: var(--border-radius-sm);
  }

  .footer-panel h3 {
    font-family: var(--font-display);
    font-size: var(--font-size-2xl);
    margin: 0 0 var(--spacing-md) 0;
    color: #000;
  }

  .footer-panel p {
    margin: 0;
    color: #000;
    line-height: var(--leading-relaxed);
  }

  .footer-panel :global(a),
  .footer-panel :global(a:hover),
  .footer-panel :global(a:focus-visible) {
    color: #000;
  }

  .author-panel-photo {
    display: block;
    width: min(100%, 240px);
    height: auto;
    border-radius: var(--border-radius-sm);
  }

  .author-panel-figure {
    margin: 0;
    padding: 0;
  }

  .author-panel-credit {
    margin-top: var(--spacing-xs);
    font-family: Georgia, serif;
    font-size: 14px;
    line-height: 1.4;
    color: #000;
    font-style: italic;
    text-align: right;
  }

  /* Standardize link hover behavior across page */
  :global(a) {
    transition: all 0.2s ease;
  }

  :global(a:hover),
  :global(a:focus-visible) {
    color: var(--color-accent);
  }
</style>
