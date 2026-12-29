# NASA-ADC-space-mission-control

I have created a Flask Project that uses HTML, Javascript, and Three.js to simulate mission control for a space rocketry flight by displaying data using graphs and timelines and a 3D orbital model. This includes specs such as speed, altitude, fuel, and temperature. For the purpose of this project, I am currently simulating the data using random numbers for now. It displays the numerical values of data, along with a timeline graph that represents how the values vary over time. It also incorporates an orbital view of major planets in the inner solar system, including Earth, Mars, and the Sun. The textures for Earth, Mars, the Sun, and the galaxy were downloaded from the NASA website. 
 
In this project, I have used HTML, Javascript, and Flask - where HTML is the front end, Flask is the back end, and we use js to send data between the two.

To make the orbital view, I used Three.JS. Three.JS is simply a 3D graphics rendering javascript library. It is a more advanced version of WebGL, the browser’s general 3D rendering API. Three.JS is more beginner-friendly and powerful, due to it being cross-browser, versatile, and GPU-using.

This was a submission to the Youngwonks Hackathon on August 16-17, 2025. As a result of being placed as a finalist in this Hackathon, I, along with others was selected to represent Youngwonks for NASA ADC challenge 2026 in the middle school category.

Certificate:
<img width="3556" height="2756" alt="CamScanner 12-28-26 19 51" src="https://github.com/user-attachments/assets/d21c2340-e17a-4c0c-b2a7-6edf524285bf" />

Here is our MS team's official video submission to NASA ADC 2025: [![Demo video](nasa-thumbnail.png)](https://www.youtube.com/watch?v=TURcdK2WHHQ)

Here is the official code for our team: https://github.com/TeamBouncyPancakes/NASA-ADC-2025

Journey:

My journey through this project started with me putting together a tutorial for how to program in ursina, which was our 3D engine choice for the entire project. The engine had very little public documentation, and so I decided to put together my custom version of it. [You can read the Ursina tutorial here](Krrish%20Gayash%20-%20Ursina%20Tutorial%20-%20NASA%20ADC%202024%20Artemis%20II%20Bouncy%20Pancakes%20-%2010032024.pdf)

My role in the team was being the 3D model designer, making all visual aspects of the craft, craft orientation(yaw, pitch, and roll), craft control, and motion. Here is one picture of a milestone I achieved, when all models modified in Blender were looking perfect for the first time. I was able to add the logos/flag as textures, and I was also now able to save the changes as a "glb file" in blender which opens directly in Ursina.

<img width="1680" height="1050" alt="nasa_3dmodels" src="https://github.com/user-attachments/assets/46baf0a8-8804-44c3-b2fb-bf36d077a608" />

Here is the orion capsule, service module, and ICPS(Interim Cryogenic Propulsion Stage, similar to one in hand book) - all 3 models in seperation ready.

<img width="532" height="405" alt="moduleseperation" src="https://github.com/user-attachments/assets/b92f004b-64b3-49c0-9e66-41a45ac51f72" />

One of the most important sections I worked on was to get the Orion spacecraft's nose to orient correctly with the trajectory. I also had to make sure that the center of the body was correctly offset from the trajectory path. My initial attempts resulted in extremely bumpy and glitchy results, as it was challenging to continuously update and render simultaneously. I broke down the problem into several small steps and nailed them one by one. Once I finally fixed the orientation - the orion was able to move along a sample trajectory correctly oriented and positioned. I had to rotate the nose by +90 and -90 depending on the original direction calculated. After this, I fused it with the trajectory code. Here is what it finally looked like, and it is also shown in the Youtube video above.

<img width="1680" height="1050" alt="Screenshot 2026-12-28 at 7 44 19 PM" src="https://github.com/user-attachments/assets/4a8dccd9-96ce-4fb8-a458-91d65be50f0c" />

Reflections:

That success led to the completion of our project! Throughout the entire journey, I truly learned a lot and enjoyed working as a team. I learned how to solve problems, collaborate, and manage. The Feedback from the NASA ADC team highlighted my contributions, and specifically appreciated the 3D models and the 3D model viewer page, which were parts of the project that I worked on with a lot of effort. To conclude, the entire project was truly a memorable experience that I will always remember.
