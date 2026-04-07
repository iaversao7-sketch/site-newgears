import HardwareModelViewer from './HardwareModelViewer'

const ARDUINO_NANO_VIEWER_DEFAULTS = {
  geometryUrl: '/robot-assets/nano33ble.geometry.json',
  loadingTitle: 'Preparing real-time control layer',
  loadingText: 'Loading Arduino Nano 33 BLE geometry.',
  errorText: 'The Arduino Nano 33 BLE geometry could not be rendered.',
  bottomBadge: 'Nano 33 BLE control',
  canvasHeightClass: 'h-[18.75rem]',
  targetRadius: 5.1,
  cameraPosition: [0, 1.16, 12.8],
  controlTarget: [0, 0.42, 0],
  minDistance: 6,
  maxDistance: 20,
  modelRotation: [-0.28, 0.52, 0],
  autoRotateSpeed: 0.0026,
  materialColor: 0x8fa6c9,
  edgeColor: 0xb791ff,
  glowColor: 0x9f86ff,
}

export default function ArduinoNanoViewer(props) {
  return <HardwareModelViewer {...ARDUINO_NANO_VIEWER_DEFAULTS} {...props} />
}
