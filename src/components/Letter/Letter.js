import React from "react";
import "./Letter.css";
// import { useFetchComments } from '../../api/hooks';

function Letter() {
  // const [name, setName] = useState('')
  // const [comment, setComment] = useState('')
  // // use hook to get
  // const { currComment } = useFetchComments()

  // const submitHandler = (event) => {
  //   // call fs to write doc
  //   event.preventDefault();
  //   console.log(name, comment);

  // }

  return (
    <div id="hello">
      <p>
      Back due to popular demand, I, Kellie, have returned to bring you the latest and greatest on the Kumasaka family! Firstly, I want to thank YOU all, the faithful readers of the Kumasaka Newsletter, for your continued patronage. It has been another big year for our family, including an engagement, a house purchase, a graduation, and, most importantly, a Seahawks Super Bowl win! 
      </p>
      <h3>Dubbie</h3>
      <p>
      Dubbie had one busy year… being retired. As per usual, this year was full of traveling (and leaving his dog behind): went to Spain and Portugal, golfed in California and Hawaii with their besties, cheered at the New York marathon, and, of course, saw the Seahawks win in San Francisco. His hobbies this year included pickling (one of my personal favorites), reading more books, dog walking Kaia, and going to concerts. He is now the biggest fan of Bruno Mars, knows who Raye is, and will go around telling my sisters “your husband is coming”. Dubbie says his greatest accomplishment this year was finishing the 3 Body Problem book... idk. 
      </p>
      <h3>Mubbie</h3>
      <p>
      2026 found Mubbie constantly in Hawaii… or at least 3 times this year. She also put in the miles (leaving her dog behind) and travelled to Arizona for Spring Training, also went to Spain and Portugal, and most notably travelled to Vegas for the BTS concert (K-drama group for the win!). She made really cute candy (bracelets) and brought actual candy to hand out and was happy she knew 2 of the songs they played. Mubbie also began volunteering at Cafe Gratis and still serves as a deacon at Presby.
      </p>
      <h3>Kellie</h3>
      <p>
        For me, 2026 was full of stand-ups, “we’ll circle back to that”, and providing timelines to relevant stakeholders at Slate Auto as a backend software engineer. Between work and business trips, I also played in a couple volleyball and softball leagues, read a lot of books, served at Seattle Upper Room on the events team, and started teaching kids at the Japanese Language School on Saturdays. The biggest thing that happened this year was that we bought a house (message me for the address!) and my lowlight was wiring away all of our money… but we’re so thankful and excited to officially move-in sometime in January! 
      </p>
      <h3>Nyle</h3>
      <p>
        This year Nyle added another sport to his repertoire: golf. From never going to the range to going on multiple golf trips with the boyz, Nyle’s goal is still to break 100 (hasn’t happened yet as of this letter). The rest of his year was full of concerts (yes, TWICE again), product design work at Genius, traveling to Europe for the first time, Pokemon card vending, watching the Seahawks win the NFC championship in-person (his 2026 highlight), and, most recently, fixing up our new house! He has a lot of ideas already diagrammed out in Figma, but it doesn’t look like any of my suggestions made it in there… Anyway, here’s this year’s NFF (Nyle Fun Fact): when he was 23, he had stress-induced shingles! Stay relaxed out there, folks, and go to therapy.
      </p>
      <h3>Lisa</h3>
      <p>
      This year was also a busy one for Lisa. She finally graduated med school and said one of her highlights was the “golden era of 4th year med school” where she went to the gym every day, vacationed to Portugal with her bestie and went to New York… honestly med school sounds pretty chill. Now, Lisa is back in Seattle with her dog Kaia, and an intern at Swedish Cherry Hill! Her life is suffering 80+ hour work weeks and eating hospital food out of necessity, but she’s delivered babies (!!) and managed diabetes (presumably not her own). 
      </p>
      <h3>Jeel</h3>
      <p>
      Out of all of us, Jill may have had the most exciting year this year. She finished up her MPH (miles per hour?) and is now in her 3rd year at OHSU in Portland. In between studying and menty-bs (can stand for both mental breakdowns and mental health breaks… both work here), she found time to ski at Whistler, run a half marathon, travel to Vietnam and Hong Kong in the summer heat, and play volleyball at Seaside. During Jill’s fall break, she went to Hawaii, where her boyfriend, now fiancé, David surprised her and proposed! We were all there to witness the beautiful event, with smiles and some tears all around. (Daveed, we cannot express how thankful we are as a family that we can hand off Jill to you.)
      </p>
      <h3>Luna</h3>
      <p>
      Luna is the same old fluffy, energetic, halitosis-prone doggo and was unfortunately unable to make an appearance on our Christmas card this year (sorry, Grandma!). Besides being abandoned by her owners, Luna enjoys her snacks, napping, and is still trying to figure out how to interact with her cousin Kaia. 
      </p>
      <p>
        Thank you all for reading this year's "Keeping up with the Kumasaka's"!
      </p>
      <p style={{textAlign: 'center'}}>Love,</p>
      <p style={{textAlign: 'center'}}>The Kumasaka fam</p>
      {/* <form onSubmit={submitHandler}>
        <input placeholder='Name' id='user' onChange={(event) => setName(event.target.value)} name='user' value={name}/>
        <input placeholder='Comment' id='comment' onChange={(event) => setComment(event.target.value)}  name='comment' value={comment}/>
        <button type='submit'>Submit</button>
      </form> */}
      <p>*Not AI-generated content</p>
    </div>
  );
}

export default Letter;
