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
    <>
      <div id="hello">
        <p>
          And could it be any happier a holiday than the return of your favorite
          author? That’s right – Jill is back! Firstly, I apologize for
          depriving you of my presence for an additional year. Apparently, we
          have a new (and rather uninformed) addition to the newsletter
          rotation. This year, our family miraculously took two trips with the
          full roster to Kauai and Disneyland! From retirements to new jobs, a
          lot happened in 2025. I’ve missed you and I KNOW you’ve missed me so
          let’s get into it!
        </p>
        <h3>Dubbie</h3>
        <p>
          Dubbie has been busy this year with watching the Mariners’ historic
          playoff run, going on golfing trips with friends, and unintentionally
          buying matching jackets with Uncle Chris. He also officiated his
          friend’s wedding (poor Kevin had no other options). Perhaps most
          notable of all – he is officially retired since July! This is likely
          not a surprise to many of you since several readers were part of his
          celebration in Seattle or Hawaii or Japan… needless to say, Dubbie is
          living his best life. He plans to use his newfound freedom learning
          how to pickle (10/10 hobby – very useful and delicious), speaking
          foreign languages (1/10 faith that this will happen), and
          “strengthening relationships with friends and relatives” (… if you
          happen to fall into this unfortunate category… I’m sorry).
        </p>
        <h3>Mubbie</h3>
        <p>
          Mubbie had a very Mubbie year of golfing, kdramaing, and serving at
          the church with the only major disruption change to her peace being
          the addition of a retired Dubbie. As mentioned above, my mom and dad
          went to Japan together - along with the entirety of Presby and
          everyone they know. They relaxed at a private Onsen, went golfing with
          “lunch after 9” (… AM? PM? Idk man I’m just the author), and sent
          wayyyy too many low-quality photos to their children. Mubbie also
          visited all 4 major islands of Hawaii this year! Overall, she
          continues to thrive and appreciates any and all prayers as she enters
          into an era of lots of Dubbie.
        </p>
        <h3>Kiwi</h3>
        <p>
          Moving on to “Kiwi” AKA “Keloid” AKA “Sprout” AKA “Lisa, I mean Jill,
          I mean Kellie” (coined by my mother). Kiwi left her old job and
          started working as a software development engineer (or “SWE” as the
          kids say) at Slate Auto this year! Her side hustle was dogsitting for
          friends and relatives and she dogsat one particularly stinky
          labradoodle for a total of 2 months while our parents galivanted
          around Japan. Kiwi also continued her reign as a member of the
          Underdog Softball Champions (a very coveted title), played more
          volleyball, and got back into running. Outside of her athletic
          endeavors, Kiwi went to several weddings and started serving on her
          church’s events team. She also turned 30… tough.
        </p>
        <h3>Niru</h3>
        <p>
          Nyle continues to be my favorite brother-in-law (barely). This year,
          Nyle went solo snowboarding, continued shredding at the skatepark, and
          attended multiple kpop concerts (← this makes him sound very cool). He
          also went to Pokémon card shows and got laid off (← less cool). He
          ALSO got a new job at Genius and is now best friends with Drake (←
          back to cool, even though the second part is a lie). Since Niru is
          new(ish) to many of you - I am introducing the “Niru Fun Fact”
          segment. This year’s NFF is that he has ~eczema~! We love an itchy
          king.
        </p>
        <h3>Tow Tow</h3>
        <p>
          Lisa is officially wrapping up medical school at OHSU! She submitted
          her residency application for Family Medicine (woohoo!!!) and is now
          slaying residency interviews. This year, she fundraised for a free
          clinic, attended 4 weddings, and went on several trips to the Oregon
          coast. She also witnessed the Mariners winning the ALDS game 5, which
          was “the best day of my life lol.” That’s right folks – not Kellie and
          Nyle’s wedding. Mariners game 5. Lisa continues to gym with the
          aspiration of becoming a “muscle mommy” and occasionally drags her
          less athletically inclined little sister with her to the gym.
        </p>
        <h3>Me (Jill)</h3>
        <p>
          I am still in medical school at OHSU and currently taking a year break
          from clinicals to get my masters in public health. This year, I went
          to Vietnam, Singapore, and Chicago in the middle of summer and sweated
          my life out, played more volleyball, and “studied” with friends at
          cafes around Portland. It’s been a year of humbling clinical
          experiences, countless crashouts, and lots of good memories with good
          people.
        </p>
        <h3>Luna Puna Tuna Wuna</h3>
        <p>
          This year started a little rough for our furry friend. She was
          struggling to walk around and had difficulty getting up from the
          ground. We apprehensively brought her to the vet who said her body
          condition score was 6.5/9. Interpretation? Luna is too fat. Thus began
          Luna’s (unwanted) weight-loss journey. She is now in pristine health,
          besides her infamous stinky breath. If you see her, please give her
          lots of congratulation pets on her transformation.
        </p>
        <p>
          Well that about sums it up! It’s been another eventful year and we at
          Kumasaka Newsletter Co. thank you for your continued support of our
          unpaid labor. If you would like to join the workers in solidarity of
          our quest to demand compensation from “The Man” (AKA Dubbie), please
          voice your opinions when you see him. Thanks for reading and Merry
          Christmas!!!
        </p>
        <p style={{ textAlign: "center" }}>Love,</p>
        <p style={{ textAlign: "center" }}>The Kumasakas</p>
      </div>
      {/* <form onSubmit={submitHandler}>
        <input placeholder='Name' id='user' onChange={(event) => setName(event.target.value)} name='user' value={name}/>
        <input placeholder='Comment' id='comment' onChange={(event) => setComment(event.target.value)}  name='comment' value={comment}/>
        <button type='submit'>Submit</button>
      </form> */}
    </>
  );
}

export default Letter;
