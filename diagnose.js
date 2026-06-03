const SYMPTOMS = {
  motor: [
    'Does not start', 'Starts slowly', 'Overheating', 'Excessive vibration',
    'Unusual noise (humming)', 'Unusual noise (grinding)', 'Burning smell',
    'Trips circuit breaker', 'Low speed / torque', 'Runs in wrong direction',
    'Sparks from motor', 'Shaft locked / seized', 'High current draw',
    'Intermittent operation', 'Smoke from windings'
  ],
  transformer: [
    'No output voltage', 'Low output voltage', 'High output voltage',
    'Overheating', 'Loud humming / buzzing', 'Burning smell', 'Oil leaking',
    'Buchholz relay tripping', 'High temperature alarm', 'Winding fault alarm',
    'Blown fuses on primary', 'Blown fuses on secondary', 'Insulation discoloration',
    'Corona discharge (crackling)', 'Tripping on load'
  ],
  generator: [
    'No voltage output', 'Low voltage output', 'Unstable voltage (fluctuating)',
    'High voltage output', 'Engine starts but no power', 'Low frequency',
    'High frequency', 'Overloading / trips', 'Excitation failure',
    'Excessive vibration', 'Overheating', 'Abnormal engine noise',
    'AVR indicator fault', 'Low power factor', 'Black smoke from exhaust'
  ],
  appliance: [
    'Does not turn on', 'Turns on but does not work', 'Overheating',
    'Making loud noise', 'Vibrating excessively', 'Burning smell', 'Sparking',
    'Trips circuit breaker / blows fuse', 'Intermittent operation',
    'Not cooling (fridge/AC)', 'Not heating (iron/heater/oven)',
    'Water leaking', 'Control panel unresponsive', 'Error code on display',
    'Drum not spinning (washer)', 'Compressor not running'
  ],
  industrial: [
    'Motor overload trip', 'Phase imbalance alarm', 'High temperature',
    'Vibration above threshold', 'Low insulation resistance', 'Drive fault',
    'PLC output failure', 'Contactor not engaging', 'Overload relay tripping',
    'Power factor too low', 'Harmonic distortion', 'Bearing failure alarm',
    'Belt / coupling failure', 'Pump cavitation', 'Pressure switch fault'
  ],
  wiring: [
    'No power at outlet', 'Breaker trips immediately', 'Breaker trips on load',
    'Partial power (some circuits dead)', 'Flickering lights',
    'Burning smell from panel', 'Sparking at outlet or switch',
    'Electric shock felt', 'Earth leakage trip (RCD/GFCI)',
    'Insulation resistance too low', 'Neutral wire fault', 'Open circuit',
    'Short circuit confirmed', 'Overloaded circuit', 'Loose connection heat'
  ]
};

const FAULT_DB = {
  motor: [
    {
      name: 'Stator Winding Short Circuit',
      symptoms: ['Does not start', 'Burning smell', 'Trips circuit breaker', 'High current draw', 'Smoke from windings'],
      severity: 'critical',
      confidence: 92,
      description: 'One or more stator winding coils have developed an inter-turn or phase-to-phase short circuit, causing excessive current and heat. This is commonly caused by insulation deterioration from age, moisture, or overloading.',
      fixes: [
        'Immediately isolate the motor from the power supply and lock out / tag out (LOTO)',
        'Use a megohmmeter to test insulation resistance between phases and to earth — values below 1MΩ indicate serious insulation damage',
        'Measure winding resistance on each phase with a multimeter — unequal values confirm shorted coils',
        'If the motor is repairable, send to a rewind workshop to replace the shorted winding coils',
        'Check and replace bearings and seals during rewind if the motor is old',
        'Before reinstalling, check supply voltage balance across all three phases',
        'Consider adding thermal overload protection (PTC thermistors) to prevent recurrence'
      ],
      safety: '⚠ DANGER: A shorted winding can cause the motor casing to become live. Test for earth voltage before touching. Always isolate at the supply panel AND at the motor terminals.'
    },
    {
      name: 'Bearing Failure',
      symptoms: ['Excessive vibration', 'Unusual noise (grinding)', 'Overheating', 'Unusual noise (humming)'],
      severity: 'moderate',
      confidence: 88,
      description: 'Motor bearings have worn, lost lubrication, or are contaminated. Bearing failure is the most common cause of motor failure. It produces distinctive grinding or squealing noises and causes vibration and heat at the bearing housing.',
      fixes: [
        'Isolate and lock out the motor safely',
        'Use a vibration analyzer or simply place a screwdriver handle against the bearing housing — grinding or rough feel confirms bearing wear',
        'Remove the motor end shields carefully and inspect the bearings visually',
        'Replace both DE (drive end) and NDE (non-drive end) bearings simultaneously even if only one is noisy',
        'Use the correct bearing type and size as per the motor nameplate or manual',
        'Clean bearing housings thoroughly before fitting new bearings',
        'Apply correct grade of grease — do not over-grease (fills 30–50% of space only)',
        'Check shaft alignment after reassembly using a dial indicator'
      ],
      safety: '⚠ Always use a bearing puller to remove old bearings — do not hammer directly on the bearing race. Incorrect fitting will damage new bearings immediately.'
    },
    {
      name: 'Single Phasing (Phase Loss)',
      symptoms: ['Starts slowly', 'Low speed / torque', 'Overheating', 'Trips circuit breaker', 'High current draw'],
      severity: 'critical',
      confidence: 85,
      description: 'One of the three supply phases has been lost, causing the motor to run on two phases. This results in very high current in the remaining windings, rapid overheating, and eventual winding burnout if not corrected quickly.',
      fixes: [
        'Shut down the motor immediately to prevent winding burnout',
        'Check all three phase voltages at the supply terminals with a multimeter',
        'Inspect and test all three fuses — replace any blown fuse',
        'Check contactors and overload relay contacts for open or pitted contacts',
        'Inspect the supply cable for any broken core',
        'Test motor winding resistance on all three phases — elevated resistance on one phase may indicate heat damage',
        'After repairs, use a phase sequence meter before restarting to confirm correct rotation',
        'Install a phase failure relay or electronic motor protection relay to prevent recurrence'
      ],
      safety: '⚠ Do not attempt to restart the motor until all three phases are confirmed balanced. Running on single phase even briefly causes permanent winding damage.'
    },
    {
      name: 'Overloading',
      symptoms: ['Overheating', 'Trips circuit breaker', 'Low speed / torque', 'Burning smell'],
      severity: 'moderate',
      confidence: 80,
      description: 'The motor is being driven beyond its rated load. The driven machine (pump, compressor, conveyor) is requiring more torque than the motor can supply at rated current, causing overheating and protection tripping.',
      fixes: [
        'Measure running current with a clamp meter and compare to motor nameplate FLA (Full Load Amps)',
        'Reduce the mechanical load on the motor — check for jammed or over-tight belts, blocked pumps, or seized couplings',
        'Check the overload relay setting — it should be set to 100–115% of nameplate FLA',
        'Inspect driven machine for wear, blockages, or misalignment that increases load torque',
        'Check supply voltage — low voltage increases current draw at the same power',
        'If the load has legitimately grown, upsize the motor to the next power rating',
        'Consider adding a Variable Frequency Drive (VFD) to regulate speed and torque'
      ],
      safety: '⚠ Always check motor temperature after corrective actions before returning to full-time operation.'
    },
    {
      name: 'Rotor Fault (Broken Rotor Bars)',
      symptoms: ['Low speed / torque', 'Unusual noise (humming)', 'Excessive vibration', 'Intermittent operation'],
      severity: 'moderate',
      confidence: 75,
      description: 'In squirrel cage induction motors, broken or cracked rotor bars create asymmetric magnetic fields, causing speed fluctuations, torque pulsations, and increased vibration. Often identified by a characteristic "growling" at partial load.',
      fixes: [
        'Perform a motor current signature analysis (MCSA) — broken bars show sideband frequencies at f ± 2sf (where s is slip)',
        'Check rotor visually if accessible — look for cracked or melted rotor bars',
        'Test rotor resistance if motor is a wound-rotor type',
        'Broken squirrel cage bars typically require rotor replacement or motor replacement',
        'For wound rotor motors, inspect and clean slip rings and check rotor connections',
        'Verify supply voltage balance — phase imbalance stresses rotor bars'
      ],
      safety: '⚠ Allow motor to cool fully before internal inspection. Lock out power supply.'
    }
  ],
  transformer: [
    {
      name: 'Winding Insulation Failure',
      symptoms: ['No output voltage', 'Burning smell', 'Tripping on load', 'Blown fuses on primary', 'Insulation discoloration'],
      severity: 'critical',
      confidence: 90,
      description: 'The insulation between transformer winding layers or between primary and secondary has broken down, causing internal short circuits. This can result in catastrophic failure, fire, or explosion in oil-cooled units.',
      fixes: [
        'Isolate transformer immediately from both HV and LV sides — use proper HV isolation procedures',
        'Perform insulation resistance test (1000V megger) between windings and between each winding and earth',
        'Test winding resistance on both primary and secondary and compare to nameplate values',
        'If oil-cooled, test oil dielectric strength — send oil sample for dissolved gas analysis (DGA)',
        'For small dry-type transformers: rewinding may be economical',
        'For large power transformers: contact specialist transformer repair firm for full assessment',
        'Install differential protection relay to detect future winding faults early'
      ],
      safety: '⚠ EXTREME DANGER: High-voltage transformers retain charge even after isolation. Always use proper earthing sticks and follow HV switching procedures. Never work alone.'
    },
    {
      name: 'Overloading / Overheating',
      symptoms: ['Overheating', 'Tripping on load', 'High temperature alarm', 'Loud humming / buzzing'],
      severity: 'moderate',
      confidence: 86,
      description: 'The transformer is supplying more load than its rated kVA. Continuous overloading degrades insulation life rapidly — every 6°C above rated temperature halves insulation life (IEEE rule of thumb).',
      fixes: [
        'Measure load current on all secondary terminals with a clamp meter',
        'Calculate total load in kVA and compare to nameplate rating',
        'Shed non-essential loads to bring transformer within its rated capacity',
        'Check cooling fans and oil radiators are functioning (for ONAN/ONAF types)',
        'Clean dust and debris from cooling fins on dry-type transformers',
        'Check oil level and condition in oil-cooled units',
        'Consider load-shedding schedule or load transfer to parallel transformer',
        'For permanent load growth, install an additional transformer and split the load'
      ],
      safety: '⚠ Do not attempt to work on the transformer while energized. Transformer enclosures can be HOT — allow cooling before opening.'
    },
    {
      name: 'Core Saturation / Over-Excitation',
      symptoms: ['Loud humming / buzzing', 'Overheating', 'High voltage output'],
      severity: 'moderate',
      confidence: 78,
      description: 'The transformer core is being driven into saturation due to overvoltage on the primary or operation at below-rated frequency. Saturation causes high magnetizing current, significant noise, and heating.',
      fixes: [
        'Measure primary voltage — compare to transformer nameplate rated voltage',
        'Check supply frequency with a frequency meter',
        'If primary voltage is high, contact the utility or check voltage regulator settings',
        'Reduce primary voltage by adjusting tap changer — change to a higher voltage tap',
        'Check for harmonic sources (VFDs, UPS systems) on the supply that may cause flux distortion',
        'Test no-load current — saturation causes abnormally high no-load current'
      ],
      safety: '⚠ Tap changer adjustment must only be done after de-energizing the transformer.'
    }
  ],
  generator: [
    {
      name: 'AVR (Automatic Voltage Regulator) Fault',
      symptoms: ['Low voltage output', 'High voltage output', 'Unstable voltage (fluctuating)', 'AVR indicator fault'],
      severity: 'critical',
      confidence: 89,
      description: 'The AVR senses output voltage and controls excitation current to the alternator field. A faulty AVR causes uncontrolled voltage — either collapsed output or dangerously high voltage that can destroy connected equipment.',
      fixes: [
        'Turn off the generator and connected load before diagnosis',
        'Measure DC excitation voltage at AVR output terminals — should be 10–60VDC depending on model',
        'Check AVR sensing voltage input matches the alternator output voltage rating on AVR label',
        'Inspect AVR for burnt components, corroded connections, or damaged sensing wires',
        'Test the AVR by replacing with a known-good unit of the same model',
        'Check the alternator excitation winding resistance — open circuit will cause zero output',
        'Verify the AVR trim potentiometer is within adjustment range',
        'If AVR is confirmed faulty, replace with correct part number from manufacturer'
      ],
      safety: '⚠ Never run a generator with uncontrolled high voltage — it will destroy all connected electrical equipment and can cause fire.'
    },
    {
      name: 'Excitation Failure / Loss of Residual Magnetism',
      symptoms: ['No voltage output', 'Engine starts but no power', 'Low voltage output'],
      severity: 'moderate',
      confidence: 82,
      description: 'The alternator has lost the residual magnetism needed to build up voltage at start. This commonly happens after a new rewind, long storage, or if the field was connected to reverse polarity. The alternator spins but produces no output.',
      fixes: [
        'Confirm engine is running at correct speed (measure frequency — should be 50Hz or 60Hz)',
        'Check that the main circuit breaker and output connections are intact',
        'Re-flash the field: Connect a 12V battery positive to the F+ terminal and negative to F- for 2–3 seconds while generator is running — this restores residual magnetism',
        'If flashing restores voltage, check AVR — the residual loss may have been caused by AVR fault',
        'Check the rotating diodes (rectifier bridge) on the exciter — open diodes cause loss of excitation',
        'Test exciter output voltage with a multimeter across exciter stator terminals'
      ],
      safety: '⚠ When flashing the field, do not leave battery connected more than 3 seconds — it will overheat the field winding.'
    },
    {
      name: 'Engine Speed / Frequency Problem',
      symptoms: ['Low frequency', 'High frequency', 'Unstable voltage (fluctuating)', 'Low voltage output'],
      severity: 'moderate',
      confidence: 84,
      description: 'Generator output frequency is directly proportional to engine speed. Low frequency indicates engine running slow (governor fault, fuel issue, or overload). High frequency indicates overspeeding (governor fault, runaway condition).',
      fixes: [
        'Measure output frequency with a multimeter or frequency meter',
        'For low frequency: check engine fuel supply, air filter, fuel filter, and fuel injectors',
        'Adjust the governor speed control — turn clockwise to increase speed on most mechanical governors',
        'For electronic governors (EFI engines): check governor module and speed sensor',
        'For high frequency: reduce load; check governor stability adjustment screw',
        'Check engine RPM directly — for 50Hz: 4-pole = 1500 RPM, 2-pole = 3000 RPM',
        'If speed is correct but frequency wrong, check number of pole pairs on alternator nameplate'
      ],
      safety: '⚠ An overspeeding generator is dangerous — shut down immediately if frequency rises above 10% of rated value.'
    }
  ],
  appliance: [
    {
      name: 'Compressor Failure (Refrigerator/AC)',
      symptoms: ['Not cooling (fridge/AC)', 'Compressor not running', 'Turns on but does not work', 'Making loud noise'],
      severity: 'critical',
      confidence: 87,
      description: 'The compressor is the heart of the refrigeration cycle. Failure can be electrical (motor winding fault, capacitor failure) or mechanical (seized compressor, loss of refrigerant). A failed compressor results in no cooling at all.',
      fixes: [
        'Check if the compressor is receiving voltage — use a multimeter at the compressor terminals',
        'Test the start capacitor and run capacitor with a capacitor tester — swollen or leaking capacitors need replacement',
        'Check the overload protector on the compressor body — reset it if it has tripped',
        'Measure compressor motor winding resistance between all terminals (C-S, C-R, S-R) — open winding means failed motor',
        'Listen for a clicking sound (compressor trying to start but failing) — often indicates bad capacitor or seized compressor',
        'Check refrigerant pressure with gauge set — zero pressure means total refrigerant loss (leak)',
        'If compressor is mechanically seized, replacement is the only option',
        'For sealed-system refrigerant leaks, a qualified refrigeration engineer must repair and recharge'
      ],
      safety: '⚠ Refrigerant handling requires certification in most countries. Do not attempt to open the refrigerant system without proper training and equipment.'
    },
    {
      name: 'Heating Element Failure',
      symptoms: ['Not heating (iron/heater/oven)', 'Turns on but does not work', 'Does not turn on'],
      severity: 'moderate',
      confidence: 90,
      description: 'The resistive heating element has broken, burnt out, or developed an open circuit. This is one of the most common appliance faults and is straightforward to diagnose and repair.',
      fixes: [
        'Unplug the appliance completely before any testing or repair',
        'Access the heating element and perform a continuity/resistance test with a multimeter',
        'A good element will show resistance of typically 10–80 ohms; an open circuit (infinite resistance) confirms failure',
        'Replace the element with an exact part number — check the wattage rating matches',
        'Inspect the element for visible burn marks, breaks, or carbon deposits',
        'Check the thermal fuse in series with the element — a blown thermal fuse will also cause no-heat',
        'For electric irons: check the thermostat/temperature control as well',
        'Ensure new element is correctly seated and all connections are tight before power-up'
      ],
      safety: '⚠ Always unplug from mains before opening any appliance. Test for mains voltage absence with a tester before touching internal components.'
    },
    {
      name: 'Washing Machine — Drum Motor or Control Board Fault',
      symptoms: ['Drum not spinning (washer)', 'Does not turn on', 'Turns on but does not work', 'Error code on display'],
      severity: 'moderate',
      confidence: 83,
      description: 'Drum not spinning can be caused by a worn carbon brush on the drive motor, a faulty motor control board (MCB), a broken drive belt, or a failed door interlock switch that prevents the cycle from starting.',
      fixes: [
        'Check the drive belt — open the back panel and inspect if belt is intact and tensioned correctly',
        'Check carbon brushes on the motor — worn brushes (less than 5mm) cause intermittent or no drum movement',
        'Inspect the door/lid interlock switch with a multimeter for continuity when closed',
        'Check for error codes in the display and look up code in the user manual for specific fault',
        'Inspect the motor control board for burnt components, swollen capacitors, or scorch marks',
        'Test the motor directly with a controlled voltage if safe to do so',
        'Check pump filter — a blocked filter can cause the machine to halt mid-cycle',
        'Reset the machine: unplug for 5 minutes, then reconnect'
      ],
      safety: '⚠ Always disconnect from mains power before opening washing machine panels. The capacitor on the motor can hold charge.'
    },
    {
      name: 'Capacitor Failure (Fan / AC Motor)',
      symptoms: ['Does not start', 'Makes loud noise', 'Low speed / torque', 'Turns on but does not work'],
      severity: 'moderate',
      confidence: 88,
      description: 'Single-phase motors (fans, air conditioner fan/compressor) use a start or run capacitor to create the phase shift needed to produce starting torque. A failed capacitor causes the motor to hum but not start, or run at reduced speed.',
      fixes: [
        'Isolate and unplug the equipment',
        'Locate the capacitor — typically a cylindrical component near the motor',
        'Visually inspect for swollen top, bulging sides, or oil leakage — these confirm failure',
        'Test with a capacitor meter or digital multimeter in capacitance mode',
        'Compare measured capacitance to value printed on the capacitor label (e.g. 12µF, 25µF)',
        'Replace with same capacitance (µF) and same or higher voltage rating',
        'Check that replacement is same type — start capacitor (AC electrolytic) or run capacitor (AC film type)',
        'After replacement test motor for correct speed and smooth starting'
      ],
      safety: '⚠ Capacitors store charge even when power is disconnected. Discharge the capacitor through a 10kΩ resistor before handling.'
    }
  ],
  industrial: [
    {
      name: 'Phase Imbalance / Voltage Unbalance',
      symptoms: ['Phase imbalance alarm', 'Motor overload trip', 'High temperature', 'Vibration above threshold'],
      severity: 'critical',
      confidence: 86,
      description: 'Supply voltage is not equal across all three phases. Even a 2% voltage unbalance causes 8% current unbalance and significant additional heating in motor windings. Persistent imbalance causes premature motor failure.',
      fixes: [
        'Measure all three phase voltages L1-L2, L2-L3, L1-L3 with a true-RMS multimeter',
        'Calculate % unbalance: (max deviation from average / average) × 100 — should be under 1%',
        'Check transformer connections on HV side for loose or corroded terminals',
        'Measure single-phase loads distribution — imbalance often caused by unequal single-phase loading',
        'Redistribute single-phase loads across phases to balance currents',
        'Inspect all contactors and fuses for resistance differences between phases',
        'Install a voltage unbalance relay (type F relay) as protection',
        'Contact utility if unbalance is on the supply side'
      ],
      safety: '⚠ Phase voltage measurements must be taken by a qualified person using a properly rated CAT III/IV multimeter.'
    }
  ],
  wiring: [
    {
      name: 'Earth Leakage / Insulation Breakdown',
      symptoms: ['Earth leakage trip (RCD/GFCI)', 'Electric shock felt', 'Low insulation resistance', 'Insulation resistance too low'],
      severity: 'critical',
      confidence: 91,
      description: 'Current is leaking from live conductors to earth through damaged insulation. This is both a shock hazard and a fire risk. The RCD/GFCI trips because current in the live and neutral conductors is no longer equal.',
      fixes: [
        'Do not reset the RCD repeatedly — find the fault first',
        'Isolate all circuits from the tripping RCD one by one to identify the faulty circuit',
        'With the faulty circuit isolated and de-energized, test insulation resistance with a 500V megger between live-neutral-earth',
        'Values below 1MΩ indicate damaged insulation — inspect cable runs for physical damage, rodent damage, or water ingress',
        'Check all socket outlets, light fittings, and appliance connection points for moisture or damage',
        'Identify and replace the section of damaged cable or faulty accessory',
        'After repair, verify insulation resistance is above 100MΩ before re-energizing',
        'Test RCD operation with test button after restoration'
      ],
      safety: '⚠ Electric shock can be fatal. If anyone has received a shock from this circuit, seek medical attention even if they feel fine — internal injuries from electrical shock may be delayed. Never bypass or remove the RCD.'
    },
    {
      name: 'Short Circuit',
      symptoms: ['Breaker trips immediately', 'Short circuit confirmed', 'Sparking at outlet or switch', 'Burning smell from panel'],
      severity: 'critical',
      confidence: 93,
      description: 'A low-resistance path has formed between live conductors (line-to-neutral or line-to-earth), causing near-infinite current to flow instantaneously. The circuit breaker trips immediately as designed. This fault is a serious fire hazard.',
      fixes: [
        'Do not reset the breaker — identify and clear the fault first',
        'Isolate the affected circuit and test with a continuity meter between L and N conductors (unplugged from supply)',
        'Disconnect all loads (unplug appliances) and retest — if short clears, suspect an appliance',
        'Test each appliance individually to find the faulty one',
        'If short persists with all loads disconnected, the fault is in the fixed wiring or socket/switch',
        'Inspect sockets and switches for internal short caused by loose wires touching, insect damage, or water',
        'For in-wall cable faults, a cable fault locator (TDR) can pinpoint the location without opening walls',
        'Replace damaged cables, sockets, or switches as needed',
        'After repair, test insulation resistance and verify correct operation before restoring supply'
      ],
      safety: '⚠ A short circuit can cause instant ignition of surrounding materials. Check for any signs of heat damage or smouldering in the area around the fault before and after repair.'
    },
    {
      name: 'Overloaded Circuit',
      symptoms: ['Breaker trips on load', 'Flickering lights', 'Overloaded circuit'],
      severity: 'moderate',
      confidence: 85,
      description: 'The total current demand of connected loads exceeds the circuit breaker or fuse rating. The thermal element of the breaker heats up slowly and trips after sustained overload. This is a fire hazard in the wiring.',
      fixes: [
        'List all appliances connected to the tripping circuit and calculate total wattage',
        'Divide by supply voltage to get current: I = P/V (e.g. 2000W ÷ 230V = 8.7A)',
        'Compare to circuit breaker rating — a 10A breaker will trip with sustained loads above 8–9A',
        'Move high-power loads (heaters, kettles, microwaves) to other circuits',
        'If this is a regularly overloaded circuit, install an additional circuit with its own breaker',
        'Never replace the breaker with a higher-rated one without verifying the cable can carry the extra current',
        'Check for loose connections in sockets and junction boxes — these add resistance and heat'
      ],
      safety: '⚠ Overloaded wiring is a leading cause of electrical fires. Cable can overheat and ignite inside walls without any visible warning.'
    }
  ]
};

function updateSymptoms() {
  const category = document.getElementById('deviceCategory').value;
  const grid = document.getElementById('symptomGrid');
  const appGroup = document.getElementById('applianceTypeGroup');

  if (!category) {
    grid.innerHTML = '<div style="color:var(--text2); font-size:0.88rem; padding:1rem 0;">Select a device category above to see relevant symptoms.</div>';
    if (appGroup) appGroup.style.display = 'none';
    return;
  }

  if (appGroup) appGroup.style.display = category === 'appliance' ? 'flex' : 'none';

  const symptoms = SYMPTOMS[category] || [];
  grid.innerHTML = symptoms.map(s => `
    <label class="symptom-item" onclick="this.classList.toggle('selected'); this.querySelector('input').checked = !this.querySelector('input').checked;">
      <input type="checkbox" value="${s}" style="pointer-events:none;"> ${s}
    </label>
  `).join('');
}

function getSelectedSymptoms() {
  return Array.from(document.querySelectorAll('.symptom-item.selected'))
    .map(el => el.querySelector('input').value);
}

function getMeasurements() {
  return {
    voltage: document.getElementById('voltage').value,
    current: document.getElementById('current').value,
    temperature: document.getElementById('temperature').value,
    frequency: document.getElementById('frequency').value,
    resistance: document.getElementById('resistance').value,
    power: document.getElementById('power').value
  };
}

function localDiagnose(category, symptoms, measurements) {
  if (!category || symptoms.length === 0) return null;
  const faults = FAULT_DB[category] || [];
  let best = null;
  let bestScore = 0;

  faults.forEach(fault => {
    const matches = fault.symptoms.filter(s => symptoms.includes(s)).length;
    if (matches === 0) return;
    let score = matches / fault.symptoms.length;

    if (measurements.temperature > 80 && (fault.name.includes('heat') || fault.name.toLowerCase().includes('heat'))) score += 0.1;
    if (measurements.current && parseFloat(measurements.current) > 0 && fault.symptoms.includes('High current draw')) score += 0.1;

    if (score > bestScore) {
      bestScore = score;
      best = { ...fault, confidence: Math.min(99, Math.round(fault.confidence * (0.7 + 0.3 * score))) };
    }
  });
  return best;
}

async function runDiagnosis() {
  const category = document.getElementById('deviceCategory').value;
  const symptoms = getSelectedSymptoms();
  const measurements = getMeasurements();
  const desc = document.getElementById('problemDesc').value.trim();
  const model = document.getElementById('modelName').value.trim();
  const age = document.getElementById('deviceAge').value;

  if (!category) { alert('Please select a device category.'); return; }
  if (symptoms.length === 0 && !desc) { alert('Please select at least one symptom or describe the problem.'); return; }

  const btn = document.getElementById('analyzeBtn');
  btn.disabled = true;
  btn.textContent = '⏳ Analyzing...';

  document.getElementById('resultPlaceholder').style.display = 'none';
  document.getElementById('resultContent').style.display = 'none';
  document.getElementById('loadingState').style.display = 'block';

  const localResult = localDiagnose(category, symptoms, measurements);

  const measurementStr = Object.entries(measurements)
    .filter(([k, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join(', ');

  const prompt = `You are an expert electrical engineer and fault diagnostician. Analyze this electrical fault report and provide a detailed diagnosis.

Device category: ${category}
${model ? 'Model: ' + model : ''}
${age ? 'Device age: ' + age : ''}
Observed symptoms: ${symptoms.length > 0 ? symptoms.join(', ') : 'None selected'}
${measurementStr ? 'Measurements: ' + measurementStr : ''}
${desc ? 'User description: ' + desc : ''}
${localResult ? 'Expert system pre-diagnosis: ' + localResult.name : ''}

Provide your diagnosis in this EXACT JSON format (no markdown, no extra text, just JSON):
{
  "faultName": "specific fault name",
  "severity": "critical|moderate|minor",
  "confidence": 85,
  "description": "2-3 sentence explanation of root cause",
  "fixes": ["step 1", "step 2", "step 3", "step 4", "step 5"],
  "safetyWarning": "one critical safety instruction"
}`;

  let result = null;

  try {
    const response = await fetch('/functions/claude', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (response.ok) {
      const data = await response.json();
      const text = data.content.map(b => b.text || '').join('').trim();
      const clean = text.replace(/```json|```/g, '').trim();
      result = JSON.parse(clean);
    }
  } catch (e) {
    result = null;
  }

  if (!result && localResult) {
    result = {
      faultName: localResult.name,
      severity: localResult.severity,
      confidence: localResult.confidence,
      description: localResult.description,
      fixes: localResult.fixes,
      safetyWarning: localResult.safety || '⚠ Always isolate equipment from the power supply before performing any maintenance.'
    };
  }

  document.getElementById('loadingState').style.display = 'none';
  btn.disabled = false;
  btn.textContent = '⚡ Analyze & Diagnose';

  if (!result) {
    document.getElementById('resultPlaceholder').style.display = 'block';
    document.getElementById('resultPlaceholder').innerHTML = '<div class="icon">⚠</div><p style="color:var(--warn)">Could not generate diagnosis. Please check your API key in chat settings or ensure you have selected symptoms.</p>';
    return;
  }

  const severityLabel = { critical: '🔴 Critical', moderate: '🟡 Moderate', minor: '🟢 Minor' };
  const content = document.getElementById('resultContent');
  content.style.display = 'block';
  content.innerHTML = `
    <div class="fault-badge ${result.severity}">${severityLabel[result.severity] || result.severity}</div>
    <div class="fault-title">${result.faultName}</div>
    <div class="fault-desc">${result.description}</div>
    <div class="confidence-label">Confidence: ${result.confidence}%</div>
    <div class="confidence-bar"><div class="confidence-fill" style="width:0%" id="confFill"></div></div>
    <div class="section-sep" style="margin-top:0">// Recommended Fix Steps</div>
    <ul class="fix-steps">
      ${result.fixes.map((f, i) => `<li><span class="step-dot">${i + 1}</span><span>${f}</span></li>`).join('')}
    </ul>
    ${result.safetyWarning ? `<div class="safety-box">${result.safetyWarning}</div>` : ''}
    <button class="btn btn-outline" style="width:100%;margin-top:1rem;font-size:0.85rem;" onclick="window.location.href='chat.html'">💬 Discuss with AI</button>
  `;

  setTimeout(() => {
    document.getElementById('confFill').style.width = result.confidence + '%';
  }, 100);

  saveToHistory({
    device: category,
    fault: result.faultName,
    severity: result.severity,
    confidence: result.confidence,
    symptoms: symptoms,
    measurements: measurements,
    description: desc,
    result: result
  });
}
