import personOne from '../data/agent-hashim.json'
import personTwo from '../data/comet.json'

const birthdayData = {
  'agent-hashim': personOne,
  'comet': personTwo,
}

export function getBirthdayData(personId) {
  return Object.hasOwn(birthdayData, personId)
    ? birthdayData[personId]
    : null
}
