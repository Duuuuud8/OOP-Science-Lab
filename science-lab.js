/* Task 1: Compile Participant Details with Shorthand Property Names */
const participantName = "Josh";
const age = 28;
const studyField = "Health Science";
const participant = {
    participantName,
    age,
    studyField,

/* Task 2: Implement a Shorthand Function for Participant Info */
displayInfo() {
    console.log(`This participant's name is ${this.participantName} they are ${this.age} year's old and study in ${this.studyField}`);
    }
};
/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// displayInfo: () => {
//     console.log(`This participant's name is ${this.participantName} they are ${this.age} year's old and study in ${this.studyField}`);
// }
// }
/*
 * Observations:
 * arrow functions cannot use `this` so it returns undefined for those (=> breaks functions)
 * `this` is taken from the surrounding scope and not from the object
 */

/* Task 4: Using Computed Property Names */
function updateParticipantInfo(object, propertyName, value) {
    return {
        ...object,
        [propertyName]: value
    };
}


participant.displayInfo();