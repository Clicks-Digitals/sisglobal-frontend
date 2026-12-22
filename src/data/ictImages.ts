import connectivitySection from '@/assets/ict-sections/connectivity.webp'
import dataCentersSection from '@/assets/ict-sections/data-centers.webp'
import smartCitiesSection from '@/assets/ict-sections/smart-cities.jpg'
import intelligentOpsSection from '@/assets/ict-sections/intelligent-ops.webp'
import audiovisualSection from '@/assets/ict-sections/audiovisual.webp'
import physicalSecuritySection from '@/assets/ict-sections/physical-security.webp'
import hardwareProducts from '@/assets/ict-products/hardware.webp'
import printingProducts from '@/assets/ict-products/printing.webp'
import softwareProducts from '@/assets/ict-products/software.webp'
import endUserComputing from '@/assets/ict-products/end-user-computing.webp'
import workstationsDisplays from '@/assets/ict-products/workstations-displays.webp'
import serversStorage from '@/assets/ict-products/servers-storage.webp'
import networkingPower from '@/assets/ict-products/networking-power.webp'
import businessPrinting from '@/assets/ict-products/business-printing.webp'
import documentScanning from '@/assets/ict-products/document-scanning.webp'
import largeFormat from '@/assets/ict-products/large-format.webp'
import barcodeCapture from '@/assets/ict-products/barcode-capture.webp'
import productivityLicensing from '@/assets/ict-products/productivity-licensing.webp'
import cloudPlatforms from '@/assets/ict-products/cloud-platforms.webp'
import securityProtection from '@/assets/ict-products/security-protection.webp'
import infrastructureApps from '@/assets/ict-products/infrastructure-apps.webp'
import enterpriseNetworking from '@/assets/ict-connectivity/enterprise-networking.webp'
import enterpriseWifi from '@/assets/ict-connectivity/enterprise-wifi.webp'
import indoorCellular from '@/assets/ict-connectivity/indoor-cellular.webp'
import networkDesign from '@/assets/ict-connectivity/network-design.webp'
import structuredCabling from '@/assets/ict-connectivity/structured-cabling.webp'
import dcInfrastructure from '@/assets/ict-data-centers/dc-infrastructure.webp'
import computeStorage from '@/assets/ict-data-centers/compute-storage.webp'
import backupRecovery from '@/assets/ict-data-centers/backup-recovery.webp'
import cybersecurity from '@/assets/ict-data-centers/cybersecurity.webp'
import identityAccess from '@/assets/ict-data-centers/identity-access.webp'
import securityOperations from '@/assets/ict-data-centers/security-operations.webp'
import smartCityInfrastructure from '@/assets/ict-smart-cities/smart-city-infrastructure.webp'
import smartBuildings from '@/assets/ict-smart-cities/smart-buildings.webp'
import iotOperations from '@/assets/ict-smart-cities/iot-operations.webp'
import energyUtilities from '@/assets/ict-smart-cities/energy-utilities.webp'
import digitalTwins from '@/assets/ict-smart-cities/digital-twins.webp'
import commandControl from '@/assets/ict-operations/command-control.webp'
import aiVision from '@/assets/ict-operations/ai-vision.webp'
import processAutomation from '@/assets/ict-operations/process-automation.webp'
import systemsIntegration from '@/assets/ict-operations/systems-integration.jpg'
import avDesign from '@/assets/ict-audiovisual/av-design.webp'
import videoWalls from '@/assets/ict-audiovisual/video-walls.webp'
import meetingRooms from '@/assets/ict-audiovisual/meeting-rooms.webp'
import digitalSignage from '@/assets/ict-audiovisual/digital-signage.webp'
import professionalAudio from '@/assets/ict-audiovisual/professional-audio.webp'
import cctv from '@/assets/ict-security/cctv.webp'
import accessControl from '@/assets/ict-security/access-control.webp'
import intrusionPerimeter from '@/assets/ict-security/intrusion-perimeter.webp'
import vehicleBarrier from '@/assets/ict-security/vehicle-barrier.webp'
import securityManagement from '@/assets/ict-security/security-management.webp'
import { tsoPhoto } from '@/data/tsoImages'

/** Pictures supplied for Connectivity, matched to the page each filename names. */
const connectivityPhotos: Record<string, string> = {
  connectivity: connectivitySection,
  'Connectivity & Network Infrastructure': connectivitySection,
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

const solutionPhotos: Record<string, string> = {
  'data-centers': dataCentersSection,
  'Data Centers & Cybersecurity': dataCentersSection,
  'smart-cities': smartCitiesSection,
  'Smart Cities & Buildings': smartCitiesSection,
  'intelligent-ops': intelligentOpsSection,
  'Intelligent Operations & Automation': intelligentOpsSection,
  audiovisual: audiovisualSection,
  'Audiovisual & Digital Experience': audiovisualSection,
  'physical-security': physicalSecuritySection,
  'Physical Security Solutions': physicalSecuritySection,
  'dc-infrastructure': dcInfrastructure,
  'Data Center Infrastructure': dcInfrastructure,
  'compute-storage': computeStorage,
  'Compute, Storage & Virtualization': computeStorage,
  'backup-recovery': backupRecovery,
  'Backup, Disaster Recovery & Business Continuity': backupRecovery,
  cybersecurity: cybersecurity,
  'Cybersecurity Architecture & Integrated Protection': cybersecurity,
  'identity-access': identityAccess,
  'Identity & Access Management': identityAccess,
  'security-operations': securityOperations,
  'Security Monitoring, Threat Management & IT/OT Security': securityOperations,
  'smart-city-infrastructure': smartCityInfrastructure,
  'Smart City & Connected Infrastructure': smartCityInfrastructure,
  'smart-buildings': smartBuildings,
  'Smart Building & BMS Integration': smartBuildings,
  'iot-operations': iotOperations,
  'IoT Platforms, Connected Devices & Predictive Operations': iotOperations,
  'energy-utilities': energyUtilities,
  'Energy & Utility Management': energyUtilities,
  'digital-twins': digitalTwins,
  'Digital Twin & Infrastructure Intelligence': digitalTwins,
  'command-control': commandControl,
  'Unified Command, Control & Operational Intelligence': commandControl,
  'ai-vision': aiVision,
  'AI Vision & Edge Analytics': aiVision,
  'process-automation': processAutomation,
  'Business Process Automation & AI-Driven Workflows': processAutomation,
  'systems-integration': systemsIntegration,
  'Systems, Data & Application Integration': systemsIntegration,
  'av-design': avDesign,
  'Audiovisual System Design & Integration': avDesign,
  'video-walls': videoWalls,
  'Video Walls, Control Rooms & Visualization': videoWalls,
  'meeting-rooms': meetingRooms,
  'Meeting Room & Video-Conferencing Solutions': meetingRooms,
  'digital-signage': digitalSignage,
  'Digital Signage & Interactive Display Solutions': digitalSignage,
  'professional-audio': professionalAudio,
  'Professional Audio Systems': professionalAudio,
  cctv: cctv,
  'CCTV, Video Surveillance & AI Video Analytics': cctv,
  'access-control': accessControl,
  'Access Control & Entry Management': accessControl,
  'intrusion-perimeter': intrusionPerimeter,
  'Intrusion Detection & Perimeter Security': intrusionPerimeter,
  'vehicle-barrier': vehicleBarrier,
  'Vehicle & Barrier Security': vehicleBarrier,
  'security-management': securityManagement,
  'Integrated Physical Security Management': securityManagement,
}

const productPhotos: Record<string, string> = {
  hardware: hardwareProducts,
  'Hardware, Devices & IT Infrastructure': hardwareProducts,
  printing: printingProducts,
  'Printing, Imaging & Data Capture': printingProducts,
  software: softwareProducts,
  'Software, Cloud & Licensing': softwareProducts,
  'end-user-computing': endUserComputing,
  'End-User Computing & Mobility': endUserComputing,
  'workstations-displays': workstationsDisplays,
  'Workstations, Displays & Peripherals': workstationsDisplays,
  'servers-storage': serversStorage,
  'Servers, Storage & Data Center Products': serversStorage,
  'networking-power': networkingPower,
  'Networking, Power & Supporting Infrastructure': networkingPower,
  'business-printing': businessPrinting,
  'Business & Enterprise Printing': businessPrinting,
  'document-scanning': documentScanning,
  'Document Scanning & Imaging': documentScanning,
  'large-format': largeFormat,
  'Large-Format & Specialized Printing': largeFormat,
  'barcode-capture': barcodeCapture,
  'Barcode, Label Printing & Data Capture': barcodeCapture,
  'productivity-licensing': productivityLicensing,
  'Productivity, Collaboration & Enterprise Licensing': productivityLicensing,
  'cloud-platforms': cloudPlatforms,
  'Cloud Platforms & Subscriptions': cloudPlatforms,
  'security-protection': securityProtection,
  'Cybersecurity, Backup & Data Protection Software': securityProtection,
  'infrastructure-apps': infrastructureApps,
  'Infrastructure Management & Business Applications': infrastructureApps,
}

export function ictAssignedPhoto(key: string) {
  return connectivityPhotos[key] ?? solutionPhotos[key] ?? productPhotos[key]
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
  return connectivityPhotos[key] ?? solutionPhotos[key] ?? productPhotos[key] ?? byKey[key] ?? tsoPhoto(key)
}
