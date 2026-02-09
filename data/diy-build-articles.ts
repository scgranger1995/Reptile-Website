import { DIYProject, DIYCategory, Difficulty } from '../types';

export const DIY_PROJECTS_DATA: DIYProject[] = [
  {
    id: '1',
    slug: 'the-modern-4x2x2',
    title: 'The Modern 4x2x2',
    category: 'Woodworking',
    diyCategory: DIYCategory.WOOD,
    time: '2 Days',
    cost: '$200-350',
    difficulty: Difficulty.INTERMEDIATE,
    description:
      'Build a sleek, modern 4x2x2 wooden enclosure with front-opening doors and integrated ventilation. This versatile design works for a wide range of medium to large reptile species.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAsHRtrZSMZXlhQrnhJEEEQhnQkDrNNdtANff67ovdGrhuj-DYQzINTwws43PbhX5TLFs2LYZopa-fQEe288ULU2XQUl46UQ36TI8cu2r2CJW4so41YrOuDstRoQXbJubRqEQfSOh8AptHRRMBUNYWk2FVZbXyjw9RDasdhfr9S6xQKFZIfdyGw0nEL3IAVutnvc_of6hE_au1RnmUoPPtQkMpBLniNC93DuWWfo55b38-8cXuuFhDBUXNBEzpdd7Y2_YVJF7oLx0',
    builds: 24,
    materials: [
      '3/4" birch plywood (2 sheets, 4x8)',
      '1/4" glass panels for sliding doors (2)',
      'Aluminum door track (upper and lower)',
      'Piano hinges (2)',
      'Screen ventilation panels (2)',
      'Wood screws (#8, 1-1/4" and 2")',
      'Aquarium-safe silicone sealant',
      'Water-based polyurethane sealer',
    ],
    tools: [
      'Table saw or circular saw',
      'Drill/driver with bit set',
      'Clamps (at least 4 bar clamps)',
      'Sanding block or orbital sander',
      'Tape measure and speed square',
      'Safety glasses and dust mask',
    ],
    steps: [
      {
        heading: 'Cut the Panels',
        content:
          'Begin by cutting all plywood panels to size according to the cut list. You will need a top, bottom, two side panels, and a back panel. The bottom panel should be 48" x 24", the sides 24" x 24", and the top and back sized to overlap the edges for a flush fit. Double-check all measurements before cutting, as precision here saves significant time during assembly. Sand all cut edges smooth with 120-grit sandpaper to remove splinters.',
      },
      {
        heading: 'Assemble the Box',
        content:
          'Pre-drill pilot holes along the joining edges to prevent the plywood from splitting. Apply a bead of wood glue along each joint before driving screws every 6 inches. Start by attaching the two side panels to the bottom, then secure the back panel, and finally the top. Use bar clamps to hold panels flush while fastening. Check for squareness by measuring diagonals before the glue sets.',
      },
      {
        heading: 'Install Ventilation and Door Tracks',
        content:
          'Cut ventilation openings in both side panels near the top, approximately 3" x 18" each. Secure aluminum screen mesh over the openings from the inside using staples or small screws and silicone. Next, install the aluminum sliding door tracks along the top and bottom front edges of the enclosure. Ensure the tracks are parallel and level so the glass doors slide smoothly without binding.',
      },
      {
        heading: 'Seal and Finish',
        content:
          'Apply three coats of water-based polyurethane to all interior surfaces, allowing full drying time between coats as specified by the manufacturer. Pay special attention to the bottom panel and any seams where moisture could penetrate. Run a bead of aquarium-safe silicone along all interior joints for a waterproof seal. Once everything is fully cured (typically 48-72 hours), slide the glass doors into the tracks and test the fit.',
      },
      {
        heading: 'Final Setup and Testing',
        content:
          'Install your heat source mounting hardware on the top panel interior before placing the enclosure in its final position. Add a substrate dam along the front bottom edge if needed to prevent bedding from falling out when doors are opened. Run all heating and lighting equipment for 24 hours without an animal present to verify that temperature gradients and humidity levels are stable. Make any adjustments to ventilation before introducing your reptile.',
      },
    ],
    suitableSpecies: [
      'bearded-dragon',
      'blue-tongue-skink',
      'ball-python',
      'corn-snake',
      'hognose-snake',
    ],
  },
  {
    id: '2',
    slug: 'tropical-bioactive-setup',
    title: 'Tropical Bioactive Setup',
    category: 'Bioactive',
    diyCategory: DIYCategory.BACKGROUNDS,
    time: '5 Hours',
    cost: '$75-120',
    difficulty: Difficulty.INTERMEDIATE,
    description:
      'Create a self-sustaining tropical bioactive vivarium with a drainage layer, live plants, and a cleanup crew. This setup dramatically reduces maintenance while providing enrichment for arboreal and tropical species.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBv66PAPr6Z7FoKv8fdT0a7Yhhi_qfWPkpP2ByA3niVqmbXtuYDZ4AG4SsdiAuI2CtD1QUznBWREDGad4ejfsCrtGgTKKpKwKxJYtD8mfjnKlOGsbpsJKYJDE8xdOQviZk8cO4f-esdm00XZ5zjVarSCpYSniAuMY2n5C9WIjRH3tJBSLWtcKlE5txLzDR88QulakHH_F10Rsmv38euSGm2uKMIB4HUt5QVVh2Y-6-fIA9IsdoGtrjPW72N0AiGfG-mqzOtZqgl83A',
    builds: 115,
    materials: [
      'LECA clay balls (2-3 bags)',
      'Mesh screen barrier',
      'ABG mix or tropical substrate blend',
      'Sphagnum moss',
      'Live tropical plants (pothos, ferns, bromeliads)',
      'Springtails and isopod starter cultures',
      'Cork bark rounds and flats',
      'Leaf litter (magnolia or live oak)',
    ],
    tools: [
      'Spray bottle or pressure sprayer',
      'Scissors or utility knife',
      'Small gardening trowel',
      'Measuring cups',
      'Tweezers or long forceps',
    ],
    steps: [
      {
        heading: 'Build the Drainage Layer',
        content:
          'Rinse the LECA clay balls thoroughly to remove dust, then spread them evenly across the bottom of the enclosure to a depth of 1.5 to 2 inches. This layer acts as a water reservoir that prevents the substrate above from becoming waterlogged. If your enclosure has a drain port, position it at the level of this layer. The drainage layer is the foundation of the entire bioactive system and proper depth is critical for long-term success.',
      },
      {
        heading: 'Add the Substrate Barrier and Soil',
        content:
          'Cut the mesh screen to fit the enclosure footprint and lay it directly on top of the LECA. This barrier prevents the soil substrate from sifting down into the drainage layer while still allowing water to pass through. On top of the mesh, add 3 to 4 inches of your ABG mix or tropical substrate blend. Lightly compress the substrate so it is firm but not packed, and mist it until evenly damp but not saturated.',
      },
      {
        heading: 'Plant and Hardscape',
        content:
          'Arrange cork bark pieces and branches first to establish the visual layout and create climbing surfaces. Then plant your live plants, starting with the largest specimens in the back corners and filling in with smaller plants toward the front. Bury root balls fully in the substrate and press soil firmly around them. Add a generous layer of leaf litter across the soil surface to provide hiding spots for the cleanup crew and help retain moisture.',
      },
      {
        heading: 'Introduce the Cleanup Crew',
        content:
          'Add springtail and isopod starter cultures directly onto the substrate surface near pieces of cork bark or under leaf litter. These microfauna will break down waste, mold, and decaying plant matter, keeping the vivarium clean. Start with at least a couple hundred springtails and 15-20 isopods for a standard enclosure. Allow the bioactive system to establish for two to four weeks before introducing your reptile or amphibian, so the plants root in and the cleanup crew population stabilizes.',
      },
    ],
    suitableSpecies: [
      'crested-gecko',
      'gargoyle-gecko',
      'green-anole',
      'dart-frog',
      'day-gecko',
    ],
  },
  {
    id: '3',
    slug: 'custom-foam-backgrounds',
    title: 'Custom Foam Backgrounds',
    category: 'Decor',
    diyCategory: DIYCategory.BACKGROUNDS,
    time: '1 Day',
    cost: '$40-80',
    difficulty: Difficulty.BEGINNER,
    description:
      'Carve and coat realistic rock or tree-bark backgrounds from expanding foam and cement. This technique transforms a plain glass enclosure into a naturalistic habitat with built-in ledges and hiding spots.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAc_bRzKE5e-lBMPjGNYi4dvRiQGsJNtXhU9k6RSXEmk9Zq_FArdXnyLxktkhD0_OTpAjkJoRxOXkktlll-2cnElDhYNUXk18pqHGmj2rTJzJr9Fdoiu95Kgd5tFPXLSDKO3fuJy8h9aZZyV8J27r-0cbzVmck1_qnwm3l6ZD7FEn3x9QLp528BnpXKBdCf6DAGSFYxcM83AQQFcJa4cAeL7pPeefcwy6Rzam6lBxFAle46y7pfMJWLvWb6AAUk0OWAfL0fIeMfLfg',
    builds: 89,
    materials: [
      'Great Stuff expanding foam (2-3 cans)',
      'Non-sanded grout or tile adhesive',
      'Acrylic paint (brown, gray, black, green)',
      'Concrete bonding agent',
      'Styrofoam sheets (1-2" thick, optional base)',
      'Aquarium-safe sealant',
    ],
    tools: [
      'Serrated knife or hot wire cutter',
      'Disposable gloves',
      'Mixing bucket and stir sticks',
      'Paintbrushes (various sizes)',
      'Heat gun (optional for texturing)',
      'Drop cloth or plastic sheeting',
    ],
    steps: [
      {
        heading: 'Lay Down the Foam Base',
        content:
          'Protect your work surface with a drop cloth or plastic sheeting, as expanding foam is extremely difficult to remove once cured. Spray the expanding foam onto the back panel of your enclosure or onto a separate board cut to fit. Build up multiple layers, allowing each layer to partially set for about 20 minutes before adding the next. Create the rough shapes of rock ledges, caves, and crevices by mounding the foam where you want raised features. Let the foam cure fully for at least 12 hours.',
      },
      {
        heading: 'Carve and Shape',
        content:
          'Once the foam is fully cured and rigid, use a serrated knife to carve away excess material and refine your rock shapes. Cut at various angles to mimic natural rock fractures and layering. Hollow out overhangs and caves to create usable hides for your animals. A hot wire cutter gives smoother results if available, but a sharp bread knife works well too. Remove all loose crumbs and fragments by brushing and shaking the piece.',
      },
      {
        heading: 'Apply Grout Coating',
        content:
          'Mix the non-sanded grout with a small amount of concrete bonding agent and water to a thick, paste-like consistency. Apply the grout mixture over the entire foam surface using a paintbrush, working it into all cracks and textures. Apply at least two coats, allowing each coat to dry for several hours. This grout shell gives the background structural strength and a realistic stone texture. Ensure there are no exposed foam areas, as uncured foam can be harmful to animals.',
      },
      {
        heading: 'Paint and Seal',
        content:
          'After the grout is fully cured, dry-brush layers of acrylic paint to achieve a natural stone appearance. Start with a dark base coat of brown or charcoal, then lightly brush on lighter tones of gray and tan to highlight raised surfaces. Add touches of green or moss color in crevices for realism. Once the paint is dry, apply two coats of aquarium-safe sealant to make the background waterproof and fully animal-safe. Allow a full 48-hour cure time before installing in the enclosure.',
      },
      {
        heading: 'Install the Background',
        content:
          'Test-fit the finished background inside the enclosure and trim any edges that prevent a flush fit against the walls. Secure the background to the back glass using aquarium-safe silicone adhesive, applying generous beads along the contact surface. Press firmly and use painter tape or braces to hold it in place while the silicone cures for 24 hours. Once set, run your hands over every surface to confirm there are no sharp edges or loose grout that could injure your animal.',
      },
    ],
    suitableSpecies: [
      'bearded-dragon',
      'crested-gecko',
      'leopard-gecko',
      'gargoyle-gecko',
      'uromastyx',
    ],
  },
  {
    id: '4',
    slug: 'pvc-reptile-enclosure',
    title: 'PVC Reptile Enclosure',
    category: 'PVC Builds',
    diyCategory: DIYCategory.PVC,
    time: '1 Day',
    cost: '$150-250',
    difficulty: Difficulty.INTERMEDIATE,
    description:
      'Construct a lightweight, stackable PVC panel enclosure with excellent insulation properties. PVC holds heat and humidity far better than glass, making it ideal for tropical and humidity-dependent species.',
    image: 'https://images.unsplash.com/photo-1504192010706-dd7f569ee2be?w=800&q=80',
    builds: 47,
    materials: [
      'Expanded PVC sheets, 1/2" thick (2 sheets, 4x8)',
      'Aluminum or plastic H-channel and U-channel',
      'Acrylic or polycarbonate sheet for door panel',
      'PVC solvent cement',
      'Stainless steel screws (#6, 3/4")',
      'Silicone sealant (100% silicone, no additives)',
      'Aluminum screen mesh for ventilation',
      'Adhesive-backed weatherstripping',
    ],
    tools: [
      'Table saw or circular saw with fine-tooth blade',
      'Drill/driver with countersink bit',
      'Heat gun',
      'Utility knife and straight edge',
      'Clamps',
      'Tape measure and marker',
    ],
    steps: [
      {
        heading: 'Measure and Cut PVC Panels',
        content:
          'Determine the final dimensions for your enclosure based on the target species. A common size for ball pythons or similar medium snakes is 48" x 24" x 16". Mark and cut all panels from the expanded PVC sheets using a table saw with a fine-tooth blade for clean edges. You will need a top, bottom, two sides, a back panel, and a panel for the front frame around the door opening. PVC cuts cleanly but produces static-charged shavings, so wipe all panels with a damp cloth afterward.',
      },
      {
        heading: 'Assemble the Enclosure Shell',
        content:
          'Pre-drill and countersink screw holes every 5 to 6 inches along each joining edge. Run a bead of PVC solvent cement along the mating surfaces, then drive screws to pull the joints tight. Assemble the bottom and back panel first, add the sides, and finish with the top. Apply a bead of silicone sealant along all interior seams for a waterproof seal. Confirm the box is square by measuring corner-to-corner diagonals before the cement fully sets.',
      },
      {
        heading: 'Install the Sliding Door Track and Ventilation',
        content:
          'Attach the U-channel tracks to the inside of the top and bottom front edges of the enclosure using silicone adhesive or small screws. The upper track should be deeper than the lower track so the acrylic door panel can be lifted into the top channel and dropped into the bottom. Cut ventilation holes on one or both side panels and cover them from the inside with aluminum screen mesh secured with silicone. Add weatherstripping along the door channel edges to minimize air gaps around the sliding panel.',
      },
      {
        heading: 'Finish the Interior',
        content:
          'Lightly sand any rough edges or screw heads on the interior surfaces so nothing can snag or injure your animal. PVC does not require sealing the way wood does, which is one of its major advantages. If you want to add a textured or colored interior, you can apply a thin coat of reptile-safe flex seal or contact paper. Install any internal hardware such as heat panel brackets, thermostat probe holders, or cord pass-throughs at this stage before the enclosure is placed into service.',
      },
      {
        heading: 'Stack and Heat Test',
        content:
          'If you are building multiple units for a rack-style setup, confirm that the external dimensions are consistent so the enclosures stack securely. Place the enclosure in its final position and install your radiant heat panel or heat mat along with a thermostat. Run the heating and any lighting equipment for at least 24 hours with a digital thermometer and hygrometer inside to confirm you are achieving the proper gradient. Adjust ventilation hole size or add additional holes if humidity runs too high for the target species.',
      },
    ],
    suitableSpecies: [
      'ball-python',
      'king-snake',
      'corn-snake',
      'boa-constrictor',
      'blue-tongue-skink',
    ],
  },
  {
    id: '5',
    slug: 'diy-led-light-controller',
    title: 'DIY LED Light Controller',
    category: 'Electronics',
    diyCategory: DIYCategory.ELECTRONICS,
    time: '3 Hours',
    cost: '$35-60',
    difficulty: Difficulty.INTERMEDIATE,
    description:
      'Build an Arduino-based LED light controller with programmable sunrise and sunset cycles. This project simulates natural photoperiods and supports seasonal daylight adjustments for healthier reptile behavior.',
    image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800&q=80',
    builds: 38,
    materials: [
      'Arduino Nano or Uno microcontroller',
      'DS3231 real-time clock module',
      'N-channel MOSFET (IRLZ44N or similar)',
      '12V LED strip (warm white, 1-2 meters)',
      '12V DC power supply (2A minimum)',
      'Prototype PCB or breadboard',
      'Jumper wires and header pins',
      '10k ohm resistor',
    ],
    tools: [
      'Soldering iron and solder',
      'Wire strippers',
      'Multimeter',
      'USB cable for Arduino programming',
      'Small screwdriver set',
    ],
    steps: [
      {
        heading: 'Wire the Real-Time Clock Module',
        content:
          'Connect the DS3231 RTC module to the Arduino using the I2C interface. Wire SDA on the RTC to analog pin A4, SCL to analog pin A5, VCC to the 5V rail, and GND to ground. The RTC module has a coin cell battery backup so it keeps accurate time even when the Arduino loses power. Flash a quick test sketch to verify the clock is communicating properly and set the correct current time before proceeding to the rest of the build.',
      },
      {
        heading: 'Set Up the MOSFET Dimming Circuit',
        content:
          'The MOSFET acts as a variable switch that allows the Arduino to control the brightness of the 12V LED strip using PWM. Connect the gate pin of the MOSFET to a PWM-capable digital pin on the Arduino through the 10k ohm resistor. The drain pin connects to the negative lead of the LED strip, and the source pin goes to the common ground shared by the Arduino and the 12V supply. The positive lead of the LED strip connects directly to the 12V power supply positive terminal.',
      },
      {
        heading: 'Upload the Sunrise-Sunset Firmware',
        content:
          'Write or download a sketch that reads the current time from the RTC and calculates a brightness value based on configurable sunrise and sunset times. During the ramp-up period, the PWM value should increase gradually from 0 to 255 over 30 to 60 minutes to simulate a natural dawn. The reverse occurs at sunset. Store the sunrise and sunset times in variables at the top of the sketch so they are easy to adjust seasonally. Upload the sketch and monitor the serial output to confirm the timing logic is correct.',
      },
      {
        heading: 'Mount and Secure the Components',
        content:
          'Transfer the working breadboard circuit to a prototype PCB by soldering each component in place for a permanent, reliable connection. Mount the finished PCB inside a small project enclosure or attach it to the outside top of the reptile enclosure using adhesive Velcro strips. Route the LED strip along the inside ceiling of the enclosure and secure it with the adhesive backing or cable clips. Bundle and zip-tie all wiring neatly so nothing hangs into the animal enclosure space.',
      },
      {
        heading: 'Calibrate and Test',
        content:
          'Set the sunrise and sunset times appropriate for your species and current season. Power up the system and use the serial monitor to watch the brightness values change in real time. Manually set the RTC to a time just before sunrise to observe the full ramp-up cycle without waiting all day. Confirm that the LED strip dims smoothly without flickering at low PWM values. If flickering occurs at very low brightness levels, increase the minimum PWM threshold in your code from 0 to around 10.',
      },
    ],
    suitableSpecies: [
      'bearded-dragon',
      'crested-gecko',
      'day-gecko',
      'chameleon',
      'green-anole',
      'uromastyx',
    ],
  },
  {
    id: '6',
    slug: 'automated-misting-system',
    title: 'Automated Misting System',
    category: 'Electronics',
    diyCategory: DIYCategory.ELECTRONICS,
    time: '4 Hours',
    cost: '$50-90',
    difficulty: Difficulty.EXPERT,
    description:
      'Design and install an automated misting system with a humidity sensor feedback loop. This closed-loop system maintains precise humidity levels and eliminates the need for manual spraying.',
    image: 'https://images.unsplash.com/photo-1585399000684-d2f72660f092?w=800&q=80',
    builds: 22,
    materials: [
      '12V diaphragm pump (80 PSI or higher)',
      'DHT22 temperature and humidity sensor',
      'Arduino Nano microcontroller',
      '5V relay module (single channel)',
      '1/4" misting nozzles (2-4)',
      '1/4" polyethylene tubing (10 feet)',
      '1-gallon water reservoir with lid',
      'Quick-connect fittings and T-splitters',
    ],
    tools: [
      'Soldering iron and solder',
      'Drill with 1/4" and 1/2" bits',
      'Wire strippers and crimpers',
      'Tubing cutter or sharp scissors',
      'Multimeter',
      'USB cable for Arduino programming',
    ],
    steps: [
      {
        heading: 'Assemble the Plumbing Circuit',
        content:
          'Connect the diaphragm pump outlet to a length of 1/4" polyethylene tubing using a quick-connect barb fitting. Run the tubing to the enclosure and use T-splitters to branch off to each misting nozzle position. Drill small holes in the enclosure top or sides to pass the tubing through and mount the nozzles so they spray downward at an angle into the habitat. Attach a short length of tubing from the pump inlet down into the water reservoir, making sure it reaches near the bottom so the pump does not run dry.',
      },
      {
        heading: 'Wire the Humidity Sensor and Relay',
        content:
          'Connect the DHT22 sensor data pin to a digital input on the Arduino with a 10k pull-up resistor between data and VCC. Mount the sensor inside the enclosure at animal height, away from direct misting spray so it reads ambient humidity rather than direct water contact. Wire the relay module signal pin to a digital output on the Arduino. Connect the pump power leads through the relay so that when the relay energizes it completes the 12V circuit to the pump. Keep the 12V pump power supply separate from the Arduino 5V supply to avoid electrical noise.',
      },
      {
        heading: 'Program the Control Logic',
        content:
          'Write an Arduino sketch that reads the DHT22 sensor at regular intervals, such as every 10 seconds. When the humidity reading falls below a configurable low threshold, the relay activates the pump for a short burst of 3 to 5 seconds, then pauses to let the mist settle and the sensor stabilize before taking another reading. When humidity rises above the high threshold, the pump stays off. Include a minimum cooldown period between pump activations to prevent over-misting and waterlogging the substrate. Add serial output logging so you can monitor the system behavior through a connected computer during the initial setup.',
      },
      {
        heading: 'Install and Calibrate',
        content:
          'Mount the Arduino and relay module in a waterproof project box outside the enclosure to protect them from humidity and splashing. Drill holes for the sensor wire, pump wiring, and tubing to pass through the project box. Fill the reservoir, power on the system, and monitor the serial output as the pump cycles. Adjust the humidity thresholds and burst duration in the code until the enclosure maintains the target range for your species. Check all tubing connections for leaks and tighten any fittings that drip.',
      },
      {
        heading: 'Long-Term Maintenance and Safety',
        content:
          'Add a water level float switch to the reservoir wired in series with the pump power to automatically cut power if the water runs out. This prevents the pump from running dry, which can burn out the motor. Clean the misting nozzles monthly by soaking them in a vinegar solution to dissolve mineral buildup. Use distilled or reverse-osmosis water to greatly reduce nozzle clogging and prevent white mineral residue on enclosure surfaces. Check the DHT22 sensor readings against a standalone hygrometer every few weeks to ensure the sensor has not drifted out of calibration.',
      },
      {
        heading: 'Optional: Add a Timer Override',
        content:
          'For species that benefit from rain cycles at specific times of day, add an RTC module and program scheduled misting sessions that run regardless of the current humidity reading. This is especially useful for chameleons and dart frogs that drink from water droplets rather than standing water. The scheduled burst can run for 30 to 90 seconds to simulate a rain event, with the humidity-based logic handling maintenance misting between sessions. Store the schedule in EEPROM so it persists through power cycles without needing to reprogram.',
      },
    ],
    suitableSpecies: [
      'chameleon',
      'crested-gecko',
      'gargoyle-gecko',
      'dart-frog',
      'green-tree-python',
      'emerald-tree-boa',
    ],
  },
];
