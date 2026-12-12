const museumRooms = [
  {
    id: "inequality", title: "Racialization And Inequality", theme: "clay",
    introduction: "Who gets to belong? A treaty and a bracero’s testimony show how U.S. policies shaped rights, work, and belonging.",
    exhibits: [
      {
        kind: "Treaty", title: "When the Border Moved", date: "1848 · The Treaty of Guadalupe Hidalgo",
        image: {file: "Treaty-Of-Hidalgo.jpg", alt: "Handwritten treaty page with English and Spanish text in parallel columns", caption: "Opening page of the Treaty of Guadalupe Hidalgo, 1848."},
        story: "Articles VIII and IX of the treaty addressed property and citizenship for Mexicans in the territories that came under U.S. control. One provision left the timing of full citizenship rights to Congress. The wording tells us what governments agreed to at the end of the war.",
        reading: "Laura E. Gómez examines how U.S. conquest reorganized political and racial power in New Mexico. In a separate family account from South Texas, Gloria Anzaldúa recalls her grandmother losing land and descendants being locked out of a family cemetery. Together, these accounts help us ask how a promise works once people have to defend it.",
        sources: [
          ["Treaty of Guadalupe Hidalgo, first page of the negotiated copy shown · DocsTeach, National Archives", "https://docsteach.org/document/guadalupe-hidalgo-original/"],
          ["Ratified treaty, Articles VIII and IX · National Archives", "https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo"],
          ["Gómez · Where Mexicans Fit in the New American Racial Order", "https://www.jstor.org/stable/j.ctt1pwt9vn.7"],
          ["Gloria E. Anzaldúa. “The Homeland, Aztlán / El otro México.” Borderlands/La Frontera, pp. 28–30."]
        ]
      },
      {
        kind: "Testimonio", title: "Wanted Only for Labor", date: "2003 · Agustín González Flores, interviewed by Laureano Martínez",
        image: {file: "bracero-program.jpg", alt: "A group of people by a train holds Mexican and U.S. flags", caption: "Mexican agricultural workers arriving by train near Stockton, California, for the beet harvest. Library of Congress."},
        story: "Agustín González Flores joined the Bracero Program in 1943. In the recording you hear in the museum, he remembers waiting in the cold and going hungry at the contracting center in Chihuahua before taking farm jobs in Texas and California. He also recalls the friendships he made and the pride he took in his work.",
        reading: "The Bracero Program recruited Mexican workers on temporary contracts to meet U.S. labor demand. Mae Ngai’s history of immigration restrictions and Natalia Molina’s work on racial scripts give us a way to ask how U.S. policy could welcome Mexican labor while limiting workers’ ability to stay. González Flores’s account shows how those rules shaped his everyday life.",
        sources: [
          ["Marjory Collins. Mexican agricultural workers arriving near Stockton, May 1943 · Library of Congress", "https://www.loc.gov/resource/cph.3c31042/"],
          ["Ngai · The Johnson-Reed Act of 1924 and the Reconstruction of Race in Immigration Law", "https://www.jstor.org/stable/j.ctt5hhr9r.10"],
          ["Molina · Birthright Citizenship beyond Black and White", "https://www.jstor.org/stable/10.1525/j.ctt4cgfv5.8"],
          ["Pablo Ruiz. Bracero oral history primary-source analysis. Course assignment."]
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
        sources: [
          ["Bring Back Sal Castro · La Raza Photograph Collection, UCLA", "https://newsroom.ucla.edu/file?fid=5aa1fdb12cfac20c38072443"],
          ["Tejeda · Genealogies of the Student “Blowouts” of 1968, in Marching Students", "https://muse.jhu.edu/book/12591"],
          ["Carlos Muñoz Jr. Youth, Identity, Power: The Chicano Movement. Verso."],
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"]
        ]
      },
      {
        kind: "Documentary", title: "Defending Mexican American Studies", date: "2011 · Tucson, Arizona",
        image: {file: "Tucson-High-UNIDOS.jpg", alt: "Students raise their fists behind a banner reading UNIDOS Presents The Youth School Board", caption: "UNIDOS students at the Tucson Unified School District board meeting, April 2011."},
        story: "The documentary Precious Knowledge follows Tucson High School students whose Mexican American Studies classes brought their families, cultures, and experiences into the classroom. When the program came under threat, students organized to defend it. In April 2011, students with the coalition UNIDOS protested at a school board meeting where a proposal would have changed some classes from core credit to electives.",
        reading: "Tara Yosso calls the knowledge and skills people use to challenge inequality resistant capital. The Tucson students drew on what they had learned in class and on their relationships with one another to explain publicly why the program mattered. Their organizing raises a question the East L.A. walkouts also asked: Who gets to decide which histories count in school?",
        sources: [
          ["From Education to Action: Inside the Arizona Ethnic Studies Battle · Truthout", "https://truthout.org/articles/from-education-to-action-inside-the-arizona-ethnic-studies-battle/"],
          ["Precious Knowledge · PBS Independent Lens", "https://www.pbs.org/independentlens/documentaries/precious-knowledge/"],
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"],
          ["Pablo Ruiz. Week 10 course journal, reflection on Precious Knowledge."]
        ]
      }
    ]
  },
  {
    id: "memory", title: "Cultural Memory", theme: "gold",
    introduction: "A Nahua manuscript and a newspaper founded by a Cuban exile show how written records carry stories across borders and generations.",
    exhibits: [
      {
        kind: "Manuscript", title: "Who Tells the Story of the Conquest?", date: "1577 · Florentine Codex, Book 12, folio 1r",
        image: {file: "Tlaxcalan.png", alt: "Color illustration of Tlaxcalan warriors and mounted Spaniards in Michoacán", caption: "A related image from the Lienzo de Tlaxcala showing Tlaxcalan and Spanish forces in Michoacán. The exhibit also discusses Book 12 of the Florentine Codex."},
        story: "Book 12 opens with an account of signs before the Spaniards arrived, including a flame in the sky. Nahua elders, authors, and artists contributed to a manuscript compiled with Franciscan friar Bernardino de Sahagún under colonial rule.",
        reading: "In The Broken Spears, Miguel León-Portilla brings together accounts from the Florentine Codex and Diego Muñoz Camargo’s account from a Tlaxcalan perspective. Linda Tuhiwai Smith’s discussion of remembering helps us ask how contributors, translators, and editors shape the histories we inherit.",
        sources: [
          ["Tlaxcalans Fight Alongside Spaniards · American Historical Association", "https://www.historians.org/resource/tlaxcalans-fight-alongside-spaniards/"],
          ["Manuscript and translations · Getty Digital Florentine Codex", "https://florentinecodex.getty.edu/book/12/folio/1r?nhTexts=0&nhTexts=4&nhTexts=5&spTexts=0&spTexts=2"],
          ["León-Portilla, ed. · The Broken Spears, chapter 1", "https://hdl.handle.net/2027/heb02772.0001.001"],
          ["Linda Tuhiwai Smith. Decolonizing Methodologies. “Remembering,” chapter 8. Zed Books, 1999."]
        ]
      },
      {
        kind: "Newspaper", title: "Patria: Publishing in Exile", date: "July 20, 1895 · New York City",
        image: {file: "marti-patria.jpg", alt: "Patria front page with a portrait of José Martí and a list of revolutionary clubs", caption: "Patria, no. 171, New York, July 20, 1895."},
        story: "José Martí founded the Spanish-language newspaper Patria in New York while organizing for Cuban independence from Spain. The July 1895 issue shown here lists clubs across several cities and prints a tribute to Martí after his death. The front page preserves a record of people building political ties and remembering a leader while living away from home.",
        reading: "In the course presentation on Martí, his years in exile are part of the story of Cuban independence. The newspaper lets us see that story through the people and clubs it records. Linda Tuhiwai Smith’s discussion of remembering offers a question for reading it today: whose experiences can we recover because someone decided they belonged in print?",
        sources: [
          ["Patria, no. 171, July 20, 1895 · Centro de Estudios Martianos via Patria Libros", "https://www.patrialibros.org/book/288"],
          ["Pablo Ruiz. José Martí and Cuban Independence. Course presentation."],
          ["Linda Tuhiwai Smith. Decolonizing Methodologies. “Remembering,” chapter 8. Zed Books, 1999."]
        ]
      }
    ]
  },
  {
    id: "healing", title: "Healing And Transformation", theme: "violet",
    introduction: "Two course journals trace a change in perspective about the knowledge families already have and the power communities should have over how their stories are told.",
    exhibits: [
      {
        kind: "Journal reflection", title: "The Knowledge We Bring Home", date: "Week 10 journal · Pablo Ruiz",
        image: {file: "family-workers.png", alt: "Framed photo of five workers wearing bright orange shirts", caption: "Framed photograph of workers, shown alongside the Week 10 reflection on family knowledge."},
        story: "Pablo Ruiz remembers translating documents for his parents. The work taught him how to communicate clearly, take responsibility, and move between different cultural settings. It was a skill he developed by helping his family.",
        reading: "Tara Yosso’s idea of community cultural wealth gives that experience a name. She describes the skills people develop through speaking and communicating across languages as linguistic capital. Seeing translation this way changes what counts as learning and helps schools recognize knowledge students already bring with them.",
        sources: [
          ["Framed photograph of workers. Supplied by the curator. Photographer and date unknown."],
          ["Pablo Ruiz. Week 10 course journal, reflection on translating for family."],
          ["Yosso · Whose Culture Has Capital?", "https://doi.org/10.1080/1361332052000341006"]
        ]
      },
      {
        kind: "Journal reflection", title: "Who Gets to Tell Our Stories?", date: "Week 8 journal · Pablo Ruiz",
        image: {file: "Cherri%CC%81e-Moraga.jpeg", alt: "Black-and-white portrait of Cherríe Moraga looking to one side", caption: "Chicana writer Cherríe Moraga, whose oral history provides another example of telling one’s own story."},
        story: "Pablo Ruiz remembers being taught to look for reliable sources in school, including government and university sites. Reading Linda Tuhiwai Smith gave him more questions to ask: Who designed the research? Who owns it? Who benefits from it?",
        reading: "In Decolonizing Methodologies, Smith examines how research tied to colonial power treated Indigenous peoples as subjects of study and discounted their own accounts. Apply Ruiz’s questions to a label in this museum. Giving the people whose experiences it describes a say in what gets shared could change who speaks, what details matter, and who the exhibit serves.",
        sources: [
          ["Cherríe Moraga: A Vital Voice · Brava for Women in the Arts", "https://www.brava.org/fierce-badass/2017/7/25/cherrie-moraga"],
          ["Pablo Ruiz. Week 8 course journal, reflection on research and positionality."],
          ["Linda Tuhiwai Smith. Decolonizing Methodologies. Introduction and chapter 1. Zed Books, 1999."],
          ["Related oral history: Cherríe Moraga · Smith College", "https://www.smith.edu/libraries/libs/ssc/vof/transcripts/Moraga.pdf"]
        ]
      }
    ]
  }
];

const entranceSources = [
  ["González Flores · Bracero History Archive transcript", "https://braceroarchive.org/items/185/"],
  ["González Flores · Interview by Laureano Martínez, Institute of Oral History, UTEP, no. 1004", "https://scholarworks.utep.edu/interviews/1004/"]
];
