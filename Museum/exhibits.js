const museumRooms = [
  {
    id: "inequality", title: "Racialization and inequality", theme: "clay",
    introduction: "Who gets to belong? A treaty and a bracero’s testimony show how U.S. policies shaped rights, work, and belonging.",
    exhibits: [
      {
        kind: "Treaty", title: "When the Border Moved", date: "1848 · The Treaty of Guadalupe Hidalgo",
        image: {file: "Treaty-Of-Hidalgo.jpg", alt: "Handwritten treaty page with English and Spanish text in parallel columns", caption: "Opening page of the Treaty of Guadalupe Hidalgo, 1848."},
        story: "Articles VIII and IX of the treaty addressed property and citizenship for Mexicans in the territories that came under U.S. control. One provision left the timing of full citizenship rights to Congress. The wording tells us what governments agreed to at the end of the war.",
        reading: "Laura E. Gómez examines how U.S. conquest reorganized political and racial power in New Mexico. In a separate family account from South Texas, Gloria Anzaldúa recalls her grandmother losing land and descendants being locked out of a family cemetery. Together, these accounts help us ask how a promise works once people have to defend it.",
        question: "What could the treaty guarantee on paper, and what evidence would show how those guarantees worked in practice?",
        sources: [
          ["The Treaty of Guadalupe Hidalgo · National Archives teaching resources", "https://www.archives.gov/education/lessons/guadalupe-hidalgo"],
          ["Treaty, Articles VIII and IX · National Archives", "https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo"],
          ["Gómez · Where Mexicans Fit in the New American Racial Order", "https://www.jstor.org/stable/j.ctt1pwt9vn.7"],
          ["Anzaldúa · The Homeland, Aztlán / El otro México, pp. 28–30", "../Readings/Chp%201-Borderlands.pdf"]
        ]
      },
      {
        kind: "Testimonio", title: "Wanted Only for Labor", date: "2003 · Agustín González Flores, interviewed by Laureano Martínez",
        image: {file: "bracero-program.jpg", alt: "A group of people by a train holds Mexican and U.S. flags", caption: "Mexican agricultural workers arriving by train near Stockton, California, for the beet harvest. Library of Congress."},
        story: "Agustín González Flores joined the Bracero Program in 1943. In the recording you hear in the museum, he remembers waiting in the cold and going hungry at the contracting center in Chihuahua before taking farm jobs in Texas and California. He also recalls the friendships he made and the pride he took in his work.",
        reading: "The Bracero Program recruited Mexican workers on temporary contracts to meet U.S. labor demand. Mae Ngai’s history of immigration restrictions and Natalia Molina’s work on racial scripts give us a way to ask how U.S. policy could welcome Mexican labor while limiting workers’ ability to stay. González Flores’s account shows how those rules shaped his everyday life.",
        question: "What does González Flores’s testimony tell us about working under a temporary contract that the contract itself could leave out?",
        sources: [
          ["Workers arriving near Stockton · Library of Congress", "https://www.loc.gov/resource/cph.3c31042/"],
          ["1942: Bracero Program · Library of Congress research guide", "https://guides.loc.gov/latinx-civil-rights/bracero-program"],
          ["González Flores transcript · Bracero History Archive", "https://braceroarchive.org/items/185/"],
          ["González Flores recording · UTEP Institute of Oral History, interview no. 1004", "https://scholarworks.utep.edu/interviews/1004/"],
          ["Ngai · The Johnson-Reed Act of 1924 and the Reconstruction of Race in Immigration Law", "https://www.jstor.org/stable/j.ctt5hhr9r.10"],
          ["Molina · Birthright Citizenship beyond Black and White", "https://www.jstor.org/stable/10.1525/j.ctt4cgfv5.8"]
        ]
      }
    ]
  },
  {
    id: "resistance", title: "Resistance", theme: "teal",
    introduction: "From the 1968 East L.A. walkouts to the fight for Mexican American Studies in Tucson, students organized to have a say in what their schools taught.",
    exhibits: [
      {
        kind: "Photograph", title: "The 1968 East L.A. Blowouts", date: "1968 · La Raza Photograph Collection, UCLA",
        image: {file: "east-la-blowouts.jpeg", alt: "Marchers fill a sidewalk holding signs, including one that reads Viva Castro", caption: "Marchers carry signs in support of Sal Castro during the East L.A. walkout movement."},
        story: "Marchers carried signs in support of Sal Castro, a teacher who supported the student walkouts. Students brought demands for bilingual education and classes that taught Mexican American history and contributions.",
        reading: "Carlos Tejeda connects those demands to rules against speaking Spanish in some schools and to curricula that overlooked students’ communities. Carlos Muñoz Jr. places the walkouts in the wider Chicano movement. Tara Yosso’s resistant capital gives us a way to name the organizing knowledge students used to challenge their schools.",
        question: "What idea about whose knowledge matters did the students’ demands challenge?",
        sources: [
          ["East L.A. Chicano Student Walkouts: 50 Years Later · UCLA Newsroom", "https://newsroom.ucla.edu/stories/east-l-a-chicano-student-walkouts:-50-years-later"],
          ["Monte Perez attends the Roosevelt High School walkout · La Raza / UCLA", "https://artsandculture.google.com/asset/monte-perez-attends-the-roosevelt-high-school-walkout/iQGXHMky7L-pqA"],
          ["East Los Angeles Walkouts · Library of Congress", "https://guides.loc.gov/latinx-civil-rights/east-la-walkouts"],
          ["Tejeda · Genealogies of the Student “Blowouts” of 1968", "../Readings/Marching_Students_Chicana_and_Chicano_Activism_in_..._----_%281_Genealogies_of_the_Student_%E2%80%9CBlowouts%E2%80%9D_of_1968%29.pdf"],
          ["Muñoz · Youth, Identity, Power", "../Readings/Munos%2C%20C.pdf"],
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"]
        ]
      },
      {
        kind: "Documentary", title: "Defending Mexican American Studies", date: "2011 · Tucson, Arizona",
        image: {file: "Tucson-High-UNIDOS.jpg", alt: "Students raise their fists behind a banner reading UNIDOS Presents The Youth School Board", caption: "UNIDOS students at the Tucson Unified School District board meeting, April 2011."},
        story: "The documentary Precious Knowledge follows Tucson High School students whose Mexican American Studies classes brought their families, cultures, and experiences into the classroom. When the program came under threat, students organized to defend it. In April 2011, students with the coalition UNIDOS protested at a school board meeting where a proposal would have changed some classes from core credit to electives.",
        reading: "Tara Yosso calls the knowledge and skills people use to challenge inequality resistant capital. The Tucson students drew on what they had learned in class and on their relationships with one another to explain publicly why the program mattered. Their organizing raises a question the East L.A. walkouts also asked: Who gets to decide which histories count in school?",
        question: "What would you tell a school board about why it matters to see your family or community’s history in class?",
        sources: [
          ["From Education to Action: Inside the Arizona Ethnic Studies Battle · Truthout", "https://truthout.org/articles/from-education-to-action-inside-the-arizona-ethnic-studies-battle/"],
          ["Precious Knowledge · PBS Independent Lens", "https://www.pbs.org/independentlens/documentaries/precious-knowledge/"],
          ["UNIDOS’s April 2011 school board protest · Tucson Weekly", "https://www.tucsonweekly.com/newsopinion/vote-on-future-of-tusd-ethnic-studies-rescheduled-for-may-5-2703010/"],
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"]
        ]
      }
    ]
  },
  {
    id: "memory", title: "Cultural memory", theme: "gold",
    introduction: "A Nahua manuscript and a newspaper founded by a Cuban exile show how written records carry stories across borders and generations.",
    exhibits: [
      {
        kind: "Manuscript", title: "Who Tells the Story of the Conquest?", date: "1577 · Florentine Codex, Book 12, folio 1r",
        image: {file: "Tlaxcalan.png", alt: "Color illustration of Tlaxcalan warriors and mounted Spaniards in Michoacán", caption: "A related image from the Lienzo de Tlaxcala showing Tlaxcalan and Spanish forces in Michoacán. The exhibit also discusses Book 12 of the Florentine Codex."},
        story: "Book 12 opens with an account of signs before the Spaniards arrived, including a flame in the sky. Nahua elders, authors, and artists contributed to a manuscript compiled with Franciscan friar Bernardino de Sahagún under colonial rule.",
        reading: "In The Broken Spears, Miguel León-Portilla brings together accounts from the Florentine Codex and Diego Muñoz Camargo’s account from a Tlaxcalan perspective. Linda Tuhiwai Smith’s discussion of remembering helps us ask how contributors, translators, and editors shape the histories we inherit.",
        question: "How does knowing who recorded and translated the accounts change how you read them?",
        sources: [
          ["Tlaxcalans Fight Alongside Spaniards · American Historical Association", "https://www.historians.org/resource/tlaxcalans-fight-alongside-spaniards/"],
          ["Lienzo de Tlaxcala · Mexico’s Secretaría de Cultura", "https://www.gob.mx/cultura/es/articulos/el-lienzo-de-tlaxcala-los-tlaxcaltecas-y-su-labor-en-la-conquista"],
          ["Manuscript and translations · Getty Digital Florentine Codex", "https://florentinecodex.getty.edu/book/12/folio/1r?nhTexts=0&nhTexts=4&nhTexts=5&spTexts=0&spTexts=2"],
          ["León-Portilla, ed. · The Broken Spears, chapter 1", "../Readings/5_Chapter_One_Omens_Foretelling_the_Arrival_of_the_Spaniards_page_3.pdf"],
          ["Smith · Decolonizing Methodologies, “Remembering”", "../Readings/Smith%2C%20L.T..pdf"]
        ]
      },
      {
        kind: "Newspaper", title: "Patria: Publishing in Exile", date: "July 20, 1895 · New York City",
        image: {file: "marti-patria.jpg", alt: "Patria front page with a portrait of José Martí and a list of revolutionary clubs", caption: "Patria, no. 171, New York, July 20, 1895."},
        story: "José Martí founded the Spanish-language newspaper Patria in New York while organizing for Cuban independence from Spain. The July 1895 issue shown here lists clubs across several cities and prints a tribute to Martí after his death. The front page preserves a record of people building political ties and remembering a leader while living away from home.",
        reading: "In the course presentation on Martí, his years in exile are part of the story of Cuban independence. The newspaper lets us see that story through the people and clubs it records. Linda Tuhiwai Smith’s discussion of remembering offers a question for reading it today: whose experiences can we recover because someone decided they belonged in print?",
        question: "What can a newspaper preserve about a community living away from home, and whose stories might still be missing?",
        sources: [
          ["Patria, no. 171, July 20, 1895 · Centro de Estudios Martianos via Patria Libros", "https://www.patrialibros.org/book/288"],
          ["Patria, July 20, 1895 · Issue index", "https://www.ismaelillo.com/Patria/registro_general.htm"],
          ["Patria, first issue · Digital Library of the Caribbean", "https://ufdc.ufl.edu/fr/AA00019218/00001"],
          ["Patria (New York, 1892–1898) · Library of Congress", "https://www.loc.gov/item/sn86071646/"],
          ["Smith · Decolonizing Methodologies, “Remembering”", "../Readings/Smith%2C%20L.T..pdf"]
        ]
      }
    ]
  },
  {
    id: "healing", title: "Healing and transformation", theme: "violet",
    introduction: "Two course journals trace a change in perspective about the knowledge families already have and the power communities should have over how their stories are told.",
    exhibits: [
      {
        kind: "Journal reflection", title: "The Knowledge We Bring Home", date: "Week 10 journal · Pablo Ruiz",
        image: {file: "family-workers.png", alt: "Framed photo of five workers wearing bright orange shirts", caption: "Framed photograph of workers, shown alongside the Week 10 reflection on family knowledge."},
        story: "In his Week 10 journal, Pablo Ruiz remembers translating documents for his parents. The work taught him how to communicate clearly, take responsibility, and move between different cultural settings. It was a skill he developed by helping his family.",
        reading: "Tara Yosso’s idea of community cultural wealth gives that experience a name. She describes the skills people develop through speaking and communicating across languages as linguistic capital. Seeing translation this way changes what counts as learning and helps schools recognize knowledge students already bring with them.",
        question: "What have you learned by helping someone in your family or community that a school might overlook?",
        sources: [
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"]
        ]
      },
      {
        kind: "Journal reflection", title: "Who Gets to Tell Our Stories?", date: "Week 8 journal · Pablo Ruiz",
        image: {file: "Cherri%CC%81e-Moraga.jpeg", alt: "Black-and-white portrait of Cherríe Moraga looking to one side", caption: "Chicana writer Cherríe Moraga, whose oral history provides another example of telling one’s own story."},
        story: "In his Week 8 journal, Pablo Ruiz remembers being taught to look for reliable sources in school, including government and university sites. Reading Linda Tuhiwai Smith gave him more questions to ask: Who designed the research? Who owns it? Who benefits from it?",
        reading: "In Decolonizing Methodologies, Smith examines how research tied to colonial power treated Indigenous peoples as subjects of study and discounted their own accounts. Apply Ruiz’s questions to a label in this museum. Giving the people whose experiences it describes a say in what gets shared could change who speaks, what details matter, and who the exhibit serves.",
        question: "Pick one museum label. What would you ask the people it describes before deciding how to tell their story?",
        sources: [
          ["Cherríe Moraga: A Vital Voice · Brava for Women in the Arts", "https://www.brava.org/fierce-badass/2017/7/25/cherrie-moraga"],
          ["Smith · Decolonizing Methodologies, introduction and chapter 1", "../Readings/Smith%2C%20L.T..pdf"],
          ["Related oral history: Cherríe Moraga · Smith College", "https://www.smith.edu/libraries/libs/ssc/vof/transcripts/Moraga.pdf"]
        ]
      }
    ]
  }
];

const entranceSources = [
  ["González Flores · Bracero History Archive transcript", "https://braceroarchive.org/items/185/"],
  ["González Flores · Institute of Oral History, UTEP, interview no. 1004", "https://scholarworks.utep.edu/interviews/1004/"],
  ["Molina · Birthright Citizenship beyond Black and White", "https://www.jstor.org/stable/10.1525/j.ctt4cgfv5.8"],
  ["Ngai · The Johnson-Reed Act of 1924 and the Reconstruction of Race in Immigration Law", "https://www.jstor.org/stable/j.ctt5hhr9r.10"]
];
