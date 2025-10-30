import React from "react";

const Fighters = [
  {
    name: "Subhash Chandra Bose",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b1/Subhas_chandra_bose_%281%29.jpg",
    description:
      "Founder of the Indian National Army, known for his fierce patriotism and slogan 'Jai Hind'.",
  },
  {
    name: "Bhagat Singh",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/54/Bhagat_Singh_1929.jpg",
    description:
      "Revolutionary freedom fighter who fought British rule with courage and sacrifice.",
  },
  {
    name: "Rani Lakshmi Bai",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/59/Rani_Lakshmibai_from_a_painting.jpg",
    description:
      "The queen of Jhansi who led her army against the British in 1857.",
  },
  {
    name: "Chandra Sekhar Azad",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/a7/Chandrasekhar_Azad.jpg",
    description:
      "Chandrashekhar Azad was famous as an Indian revolutionary and freedom fighter against British colonial rule, particularly for his courageous leadership and militant approach to achieving independence. ",
  },
  {
    name: "Mangal Pandey",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9e/Mangal_Pandey.jpg",
    description:
      "Mangal Pandey is famous for his act of rebellion against the British East India Company in 1857, which is considered a pivotal event in the Indian Rebellion of 1857 (also known as the Sepoy Mutiny). ",
  },
  {
    name: "Alluri Sitaramaraju",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/f5/Alluri_Sita_Rama_Raju_statue.jpg",
    description:
      "Alluri Sitarama Raju is well known for leading the Rampa Rebellion (1922-1924) against British rule, using guerrilla warfare to fight oppressive forest laws that threatened tribal people's traditional way of life.",
  },
  {
    name:"Tantia Tope",
    image:"https://archives.vsktelangana.org/wp-content/uploads/2024/04/tantia-tope.jpg",
    description:"Tantia Tope was a prominent Indian leader and one of the finest generals during the Indian Rebellion of 1857 against British rule"
  },
  {
    name:"M.K Gandhi",
    image:"https://upload.wikimedia.org/wikipedia/commons/7/7a/Mahatma-Gandhi%2C_studio%2C_1931.jpg",
    description:"Gandhi is internationally esteemed for his doctrine of nonviolent protest (satyagraha) to achieve political and social progress"
  },
];

const FreedomFighters = () => {
  return (
    <div className="container">
      <h2 className="ext-2xl font-bold mb-6 text-center" > Freedom Fighters</h2>
      <div className="cards">
        {Fighters.map((fighter, index) => (
          <div key={index} className="card">
            <img src={fighter.image} alt={fighter.name} />
            <div className="card-content">
              <h3>{fighter.name}</h3>
              <p>{fighter.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FreedomFighters;
