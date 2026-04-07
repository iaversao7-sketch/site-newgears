import HardwareModelViewer from './HardwareModelViewer'

const RASPBERRY_PI_VIEWER_DEFAULTS = {
  geometryUrl: '/robot-assets/raspberry-pi-5.geometry.json',
  loadingTitle: 'Preparing 3D compute layer',
  loadingText: 'Loading Raspberry Pi 5 geometry.',
  errorText: 'The Raspberry Pi 5 geometry could not be rendered.',
  bottomBadge: 'Pi 5 compute core',
  canvasHeightClass: 'h-[18.75rem]',
  targetRadius: 4.45,
  cameraPosition: [0, 1.5, 14.4],
  controlTarget: [0, 0.72, 0],
  minDistance: 7,
  maxDistance: 22,
}

export default function RaspberryPiViewer(props) {
  return <HardwareModelViewer {...RASPBERRY_PI_VIEWER_DEFAULTS} {...props} />
}
