export const TOOL_LOGOS: Record<string, string> = {
  'Arduino IDE': '/logos/arduino.svg',
  'C++': '/logos/cplusplus.svg',
  Android: '/logos/android.svg',
  'Google Colab': '/logos/googlecolab.svg',
  Eagle: '/logos/autodesk.svg',
  EasyEDA: '/logos/easyeda.svg',
  EasyBuilder: '/logos/easybuilder.svg',
  Firebase: '/logos/firebase.svg',
  'GX Works': '/logos/gxworks.svg',
  Jupyter: '/logos/jupyter.svg',
  'VS Code': '/logos/vscode.svg',
  EPLAN: '/logos/eplan.svg',
  SolidWorks: '/logos/solidworks.svg',
  Kotlin: '/logos/kotlin.svg',
  'Nextion Editor': '/logos/nextion.svg',
  OpenCV: '/logos/opencv.svg',
  'TIA Portal': '/logos/siemens.svg',
  'Raspberry Pi': '/logos/raspberrypi.svg',
  Tinkercad: '/logos/tinkercad.svg',
  Ultralytics: '/logos/ultralytics.svg',
  Keras: '/logos/keras.svg',
  PyTorch: '/logos/pytorch.svg',
  TensorFlow: '/logos/tensorflow.svg',
  'CX-One': '/logos/cxone.svg',
  Python: '/logos/python.svg',
  Proteus: '/logos/proteus.svg',

  // Hardware platforms
  'Siemens S7-1200': '/logos/siemens.svg',
  'Siemens S7-200 SMART': '/logos/siemens.svg',
  'Omron NJ/NX Series': '/logos/omron.svg',
  'SIMATIC TP1200 Comfort': '/logos/siemens.svg',
  'Smart 700 IE': '/logos/siemens.svg',
  'Nextion HMI': '/logos/nextion.svg',
  'ESP32 / ESP32-S3': '/logos/espressif.svg',
  'ESP8266 (NodeMCU)': '/logos/espressif.svg',
  STM32: '/logos/stmicroelectronics.svg',
  'Arduino (Nano, Uno, Mega, Giga)': '/logos/arduino.svg',

  // Operating systems
  Windows: '/logos/windows.svg',
  Ubuntu: '/logos/ubuntu.svg',
  Debian: '/logos/debian.svg',
  'Red Hat': '/logos/redhat.svg'
};

export const TOOL_ABBR: Record<string, string> = {
  'Digital Multimeter': 'DMM',
  'Clamp Meter': 'CLAMP',
  'Megger (Insulation Resistance Tester)': 'MEG',
  'Loop Calibrator': 'LOOP',
  'HART Communicator': 'HART',
  Oscilloscope: 'OSC',
  'Logic Analyzer': 'LA',
  'DC Bench Power Supply': 'PSU',
  'Soldering / Hot Air Rework Station': 'SOLD',
  'Shift Register (74HC595)': '595',
  'Counter (74LS93)': '93',
  'I/O Expander (PCF8574)': 'PCF',
  'LED Driver (MAX7219)': 'MAX',
  'RFID/NFC Reader': 'RFID',
  'BMS Module': 'BMS'
};

export function getToolLogo(name: string): string | undefined {
  return TOOL_LOGOS[name];
}

export function getToolAbbr(name: string): string {
  if (TOOL_ABBR[name]) return TOOL_ABBR[name];

  const words = name.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/);
  return words
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}
