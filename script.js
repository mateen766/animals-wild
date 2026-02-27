const animals = [
    {
        name: "Cat 🐈",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cat_November_2010-1a.jpg",
        desc: "Cats are very independent but love a good head scratch. They usually sleep 12-16 hours a day.",
        diet: "They mainly prefer eating meat, fish, chicken, and specialized dry or wet cat food.",
        games: "Chasing laser lights, playing with a ball of yarn, and playing hide-and-seek.",
        medicine: "Hide pill medicines inside a tasty treat like cheese. Give liquid medicine directly into their mouth using a plastic syringe."
    },
    {
        name: "Dog 🐕",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/German_Shepherd_-_DSC_0346_%2810096362833%29.jpg",
        desc: "Dogs are extremely loyal and highly social companions. They express their love and happiness by wagging their tails.",
        diet: "Boiled meat, bones, commercial dog food, and some dog-safe vegetables.",
        games: "Fetch (retrieving thrown balls or sticks), tug-of-war, and running around in the park.",
        medicine: "Mix the medicine deeply in peanut butter or their favorite chewy dog treat so they won't even notice it."
    },
    {
        name: "Elephant 🐘",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg",
        desc: "Very intelligent, massive, and emotional animals. They use their long trunks like hands to pick things up.",
        diet: "Large amounts of fresh grass, tree leaves, sweet fruits, and sugarcane daily.",
        games: "Taking long baths, enthusiastically splashing water, and playing in the mud with their elephant families.",
        medicine: "Zookeepers usually hide their medicine completely inside their favorite soft fruits, like bananas or watermelons, or within their grass feed."
    },
    {
        name: "Goat 🐐",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Hausziege_04.jpg",
        desc: "Curious and highly energetic animals. Goats are incredible climbers and love to jump on almost anything.",
        diet: "They graze on green grass, leaves, dry hay, and small shrubs.",
        games: "Jumping on top of boxes or rocks, and playfully head-butting with other goats in the herd.",
        medicine: "Liquid medicine is given using a drenching syringe, inserted safely straight into the back of their mouth."
    },
    {
        name: "Cow 🐄",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Cow_female_black_white.jpg",
        desc: "Calm and very peaceful farm animals. They swallow their food quickly first and later sit to chew the cud for hours.",
        diet: "Fresh green grass, dried hay, corn silage, and grain feeds.",
        games: "Happily running around in open green pastures and resting peacefully alongside other farm animals.",
        medicine: "Medical powder or liquid is mixed with their sweet molasses, feed, or given using a safe drenching gun."
    },
    {
        name: "Lion 🦁",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
        desc: "Known worldwide as the King of the Jungle. They live in family groups called 'Prides' and love sleeping up to 20 hours a day.",
        diet: "Strict carnivores. They primarily hunt zebras, buffaloes, and other large wild life.",
        games: "Play-wrestling with each other, stalking each other, and practicing sneaky ambush attacks.",
        medicine: "For safety, zookeepers completely hide their medicinal pills deep inside large, raw chunks of meat."
    },
    {
        name: "Tiger 🐅",
        image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Walking_tiger_female.jpg",
        desc: "Solitary hunters and breathtakingly beautiful big cats. Unlike most other felines, tigers actually love being in the water.",
        diet: "They prefer hunting alone and heavily consume deer, wild boars, and other large prey.",
        games: "Swimming playfully in lakes and ponds, and pouncing on floating wooden logs.",
        medicine: "Medicine is administered cautiously by hiding it deep inside a large piece of raw meat before being tossed into their enclosure."
    },
    {
        name: "Giraffe 🦒",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Giraffe_Mikumi_National_Park.jpg",
        desc: "The tallest beautiful animal on land. Amazingly, they only need to sleep a few minutes every single day.",
        diet: "They use their long necks to graze on leaves from very tall trees, deeply favoring Acacia leaves.",
        games: "They playfully and gently swing their long necks at friends, a harmless fun game known as 'necking'.",
        medicine: "Meds are offered wrapped in their favorite tasty foliage or sweet fruits, often fed using long sticks by caretakers."
    },
    {
        name: "Parrot 🦜",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Macaw_sitting_on_a_branch.jpg",
        desc: "Highly intelligent, vividly colored birds that possess the unique capability of mimicking human speech and sounds.",
        diet: "Bird seeds, nuts, fresh fruits (like apples and guavas), and they even happily eat fresh green chilies.",
        games: "Chewing on wooden puzzle blocks, safely swinging on hanging rings, and aggressively solving foraging puzzles.",
        medicine: "Liquid drugs or vitamins are carefully dripped into the side of their beak using a tiny dropper to ensure swallowing."
    },
    {
        name: "Hen 🐓",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/84/Hen_and_chicks.jpg",
        desc: "Very social flock birds that maintain a strict and structured hierarchy, which is commonly known as a 'pecking order'.",
        diet: "A mixture of grains, seeds, little bugs, worms, and various healthy kitchen food scraps.",
        games: "Dust bathing in dry soil to keep their feathers clean, and persistently scratching the ground to look for tasty hidden bugs.",
        medicine: "Usually, necessary powdered or liquid medicines are completely dissolved right into their daily drinking water."
    },
    {
        name: "Monkey 🐒",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/43/Macaca_fascicularis_%28Long-tailed_macaque%29.jpg",
        desc: "Extremely smart, deeply mischievous animals that are exceptionally excellent at impersonating human behaviors.",
        diet: "Fresh sweet fruits (especially bananas), raw seeds, leaves, and various small nutritious insects.",
        games: "Swinging vigorously across tall tree branches and endlessly chasing their monkey friends through the forest canopy.",
        medicine: "Medicines are disguised smoothly inside sweet fruits like mashed bananas or mixed thoroughly with sweet fruit juice."
    },
    {
        name: "Rabbit 🐇",
        image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Oryctolagus_cuniculus_Rc5.jpg",
        desc: "Timid and incredibly fast runners. Their prominent long ears provide them with excellent hearing for easy predator evasion.",
        diet: "Fresh raw carrots, immense amounts of dry hay, leafy greens, and specially-made rabbit pellets.",
        games: "Sprinting rapidly through small artificial tunnels and playfully tossing tiny bell-toys around with their small mouths.",
        medicine: "Medicine is blended securely into sweet applesauce or mashed bananas, directly given via a needleless oral syringe."
    },
    {
        name: "Horse 🐎",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Sorrel_horse_enclosure.jpg",
        desc: "Powerful, majestic, and highly smart animals boasting brilliant memories and exceptional understanding of human emotions.",
        diet: "Fresh pasture grass, large amounts of dry hay, oats, and various essential complex grains.",
        games: "Fast galloping smoothly around open paddocks and excitedly nudging big heavy playground balls with their heads.",
        medicine: "Treatment is mixed effectively into sweet molasses or apple sauce directly in their main feed bucket so they eat it happily."
    },
    {
        name: "Duck 🦆",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Mallard2.jpg",
        desc: "Endearing water-loving birds equipped with completely waterproof feathers and webbed feet designed specifically for great swimming.",
        diet: "Various aquatic plants from the water's surface, little bugs, tiny insects, and nutritional grains.",
        games: "Enthusiastic underwater diving contests, speedily catching small water bugs, and heavy, playful water-splashing.",
        medicine: "Necessary meds are simply dissolved straight into their small water troughs or lightly sprinkled over their daily fresh feed."
    },
    {
        name: "Camel 🐪",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/43/07._Camel_Profile%2C_near_Silverton%2C_NSW%2C_07.07.2007.jpg",
        desc: "Famous worldwide as the 'Ship of the Desert.' They impressively store fat entirely in their humps and can endure days without drinking water.",
        diet: "Coarse and thorny desert plants, dry desert grasses, and sweet dates.",
        games: "Sprinting rapidly in organized desert races and rolling playfully around in the incredibly deep, heated desert sand.",
        medicine: "Large-dosed medical liquids are administered safely via a long smooth drenching pipe strictly to the far back of the camel's throat."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const gridContainer = document.getElementById("card-grid");

    animals.forEach((animal, index) => {
        const card = document.createElement("div");
        card.className = "animal-card";
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${animal.image}" alt="${animal.name}" loading="lazy" onerror="this.onerror=null; this.src='https://via.placeholder.com/800x600?text=${animal.name}';">
            </div>
            <div class="card-body">
                <h2 class="animal-name">${animal.name}</h2>
                <div class="desc">${animal.desc}</div>
                
                <div class="info-box diet">
                    <h3 class="info-title">🥗 Diet & Food</h3>
                    <div class="info-text">${animal.diet}</div>
                </div>
                
                <div class="info-box games">
                    <h3 class="info-title">🎾 Favorite Games</h3>
                    <div class="info-text">${animal.games}</div>
                </div>
                
                <div class="info-box medicine">
                    <h3 class="info-title">💊 Medical Care</h3>
                    <div class="info-text">${animal.medicine}</div>
                </div>
            </div>
        `;

        gridContainer.appendChild(card);
    });
});
