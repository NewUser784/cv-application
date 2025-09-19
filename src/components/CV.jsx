import "../styles/cv.css";

function CV({formData, displayed, setDisplayed, decreaseCounter}) {
    return (
        <div className="cv">
            <div className="data-container">
                <div className="user-contact-container">
                    <h1>{formData.userFullName}</h1>
                    <div className="user-contact-info">
                        <span>{formData.userEmail}</span><span>{formData.userPhone}</span>
                    </div>
                </div>
                <div className="education-content">
                    <h2>Education</h2>
                    <div className="school-period">
                        <p>{formData.schoolName}</p>
                        <p>{formData.schoolStartDate} - {formData.schoolEndDate}</p>
                    </div>
                    <p>{formData.degree}</p>
                </div>
                <div className="experience">
                    <h2>Practical Experience</h2>
                    <div className="job-period">
                        <p>{formData.companyName} - {formData.positionTitle}</p><p>{formData.jobStartDate} - {formData.jobEndDate}</p>
                    </div>
                    <p>{formData.jobResponsabilities}</p>
                </div>
            </div>

            <div className="button-container" id="cv-previous-but">
                <button onClick={() => decreaseCounter(displayed, setDisplayed)}>Previous</button>
            </div>
        </div>
    );
}

export default CV;