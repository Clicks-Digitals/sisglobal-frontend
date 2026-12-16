import connectivity from '@/assets/ict-connectivity/connectivity.webp'
import enterpriseNetworking from '@/assets/ict-connectivity/enterprise-networking.webp'
import enterpriseWifi from '@/assets/ict-connectivity/enterprise-wifi.webp'
import indoorCellular from '@/assets/ict-connectivity/indoor-cellular.webp'
import networkDesign from '@/assets/ict-connectivity/network-design.webp'
import structuredCabling from '@/assets/ict-connectivity/structured-cabling.webp'
import { tsoPhoto } from '@/data/tsoImages'

/** Pictures supplied for Connectivity, matched to the page each filename names. */
const connectivityPhotos: Record<string, string> = {
  connectivity: connectivity,
  'Connectivity & Network Infrastructure': connectivity,
  'enterprise-networking': enterpriseNetworking,
  'Enterprise Networking & Intelligent Connectivity': enterpriseNetworking,
  'enterprise-wifi': enterpriseWifi,
  'Enterprise Wi-Fi & Intelligent Wireless': enterpriseWifi,
  'indoor-cellular': indoorCellular,
  'Indoor Cellular Connectivity': indoorCellular,
  'structured-cabling': structuredCabling,
  'Structured Cabling & Fiber Infrastructure': structuredCabling,
  'network-design': networkDesign,
  'Network Design, Integration & Lifecycle Support': networkDesign,
}

export function ictAssignedPhoto(key: string) {
  return connectivityPhotos[key]
}

const byKey: Record<string, string> = {
  overview: tsoPhoto('overview'),
  'solutions-services': tsoPhoto('transmission'),
  'products-supply': tsoPhoto('inventory'),
  'how-we-deliver': tsoPhoto('noc'),
  connectivity: tsoPhoto('transmission'),
  'enterprise-networking': tsoPhoto('transmission'),
  'enterprise-wifi': tsoPhoto('ibs'),
  'indoor-cellular': tsoPhoto('ibs'),
  'structured-cabling': tsoPhoto('installation'),
  'network-design': tsoPhoto('capacity'),
  'Enterprise Networking & Intelligent Connectivity': tsoPhoto('transmission'),
  'Enterprise Wi-Fi & Intelligent Wireless': tsoPhoto('ibs'),
  'Indoor Cellular Connectivity': tsoPhoto('ibs'),
  'Structured Cabling & Fiber Infrastructure': tsoPhoto('installation'),
  'Network Design, Integration & Lifecycle Support': tsoPhoto('capacity'),
  'data-centers': tsoPhoto('power'),
  'dc-infrastructure': tsoPhoto('power'),
  'compute-storage': tsoPhoto('capacity'),
  'backup-recovery': tsoPhoto('packing'),
  cybersecurity: tsoPhoto('inspection'),
  'identity-access': tsoPhoto('surveys'),
  'security-operations': tsoPhoto('noc'),
  'smart-cities': tsoPhoto('civil'),
  'smart-city-infrastructure': tsoPhoto('civil'),
  'smart-buildings': tsoPhoto('installation'),
  'iot-operations': tsoPhoto('noc'),
  'energy-utilities': tsoPhoto('power-energy'),
  'digital-twins': tsoPhoto('capacity'),
  'intelligent-ops': tsoPhoto('noc'),
  'command-control': tsoPhoto('noc'),
  'ai-vision': tsoPhoto('surveys'),
  'process-automation': tsoPhoto('resources'),
  'systems-integration': tsoPhoto('integration'),
  audiovisual: tsoPhoto('ibs'),
  'av-design': tsoPhoto('ibs'),
  'video-walls': tsoPhoto('noc'),
  'meeting-rooms': tsoPhoto('surveys'),
  'digital-signage': tsoPhoto('packing'),
  'professional-audio': tsoPhoto('field'),
  'physical-security': tsoPhoto('inspection'),
  cctv: tsoPhoto('inspection'),
  'access-control': tsoPhoto('surveys'),
  'intrusion-perimeter': tsoPhoto('civil'),
  'vehicle-barrier': tsoPhoto('fleet'),
  'security-management': tsoPhoto('noc'),
  hardware: tsoPhoto('inventory'),
  'end-user-computing': tsoPhoto('inventory'),
  'workstations-displays': tsoPhoto('packing'),
  'servers-storage': tsoPhoto('power'),
  'networking-power': tsoPhoto('transmission'),
  printing: tsoPhoto('packing'),
  'business-printing': tsoPhoto('packing'),
  'document-scanning': tsoPhoto('inspection'),
  'large-format': tsoPhoto('civil'),
  'barcode-capture': tsoPhoto('inventory'),
  software: tsoPhoto('capacity'),
  'productivity-licensing': tsoPhoto('capacity'),
  'cloud-platforms': tsoPhoto('noc'),
  'security-protection': tsoPhoto('inspection'),
  'infrastructure-apps': tsoPhoto('integration'),
  'Connectivity & Network Infrastructure': tsoPhoto('transmission'),
  'Data Centers & Cybersecurity': tsoPhoto('power'),
  'Smart Cities & Buildings': tsoPhoto('civil'),
  'Intelligent Operations & Automation': tsoPhoto('noc'),
  'Audiovisual & Digital Experience': tsoPhoto('ibs'),
  'Physical Security Solutions': tsoPhoto('inspection'),
  'Hardware, Devices & IT Infrastructure': tsoPhoto('inventory'),
  'Printing, Imaging & Data Capture': tsoPhoto('packing'),
  'Software, Cloud & Licensing': tsoPhoto('capacity'),
}

export function ictPhoto(key: string) {
  return connectivityPhotos[key] ?? byKey[key] ?? tsoPhoto(key)
}
