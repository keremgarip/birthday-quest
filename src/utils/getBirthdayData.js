import personOne from '../data/agent-hashim.json'
import personTwo from '../data/comet.json'

const birthdayData = {
  '4767': personOne,
  '0421': personTwo,
}

export function getBirthdayData(personId) {
  return Object.hasOwn(birthdayData, personId)
    ? birthdayData[personId]
    : null
}
