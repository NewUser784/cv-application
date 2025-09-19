import { useState } from "react";
import CV from "./CV";
import "../styles/forms.css";

function FormContainer() {
    const [displayed, setDisplayed] = useState(0);
    const [formData, setFormData] = useState({
        userFullName: "",
        userEmail: "",
        userPhone: "",
        schoolName: "",
        degree: "",
        schoolStartDate: "",
        schoolEndDate: "",
        companyName: "",
        positionTitle: "",
        jobResponsabilities: "",
        jobStartDate: "",
        jobEndDate: ""
    });

    if (displayed === 0) {
        return (
            <div className="form-container">
                <FormTitle title="General Information" />
                <FirstForm formData={formData} setFormData={setFormData} displayed={displayed} setDisplayed={setDisplayed} />
            </div>
        );
    } else if (displayed === 1) {
        return (
            <div className="form-container">
                <FormTitle title="Education" />
                <SecondForm formData={formData} setFormData={setFormData} displayed={displayed} setDisplayed={setDisplayed} />
            </div>
        );
    } else if (displayed === 2) {
        return (
            <div className="form-container" id="third-form-container">
                <FormTitle title="Practical Experience" />
                <ThirdForm formData={formData} setFormData={setFormData} displayed={displayed} setDisplayed={setDisplayed} />
            </div>
        );
    } else if (displayed === 3) {
        return (
            <div className="cv-container">
                <CV formData={formData} displayed={displayed} setDisplayed={setDisplayed} decreaseCounter={decreaseCounter} />
            </div>
        );
    }

}

function FormTitle({title}) {
    return (
        <h1 className="form-title">{title}</h1>
    );
}

function updateFormData(formData, setFormData, key, value) {
    const newForm = {...formData, [key]: value};
    setFormData(newForm);
}

function decreaseCounter(displayed, setDisplayed) {
    setDisplayed(displayed - 1);
}

function increaseCounter(displayed, setDisplayed) {
    setDisplayed(displayed + 1); 
}

function FirstForm({displayed, setDisplayed, formData, setFormData}) {
    return (
        <form id="first-form">
            <div>
                <label htmlFor="user_full_name">FULL NAME</label>
                <input type="text" id="user_full_name" name="user_full_name" maxLength={35} required
                    value={formData.userFullName} onChange={(e) => updateFormData(formData, setFormData, "userFullName", e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="user_email">EMAIL</label>
                <input type="email" id="user_email" name="user_email" maxLength={50} required
                    value={formData.userEmail} onChange={(e) => updateFormData(formData, setFormData, "userEmail", e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="user_phone">PHONE</label>
                <input type="tel" id="user_phone" name="user_phone" maxLength={20} required
                    value={formData.userPhone} onChange={(e) => updateFormData(formData, setFormData, "userPhone", e.target.value)}
                />
            </div>
            <div className="button-container">
                <button type="button" onClick={() => increaseCounter(displayed, setDisplayed)}>Next</button>
            </div>
        </form>
    );
}

function SecondForm({displayed, setDisplayed, formData, setFormData}) {
    return (
        <form id="second-form">
            <div>
                <label htmlFor="school_name">SCHOOL</label>
                <input type="text" id="school_name" name="school_name" maxLength={35} required
                    value={formData.schoolName} onChange={(e) => updateFormData(formData, setFormData, "schoolName", e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="degree">DEGREE AWARDED</label>
                <input type="text" id="degree" name="degree" maxLength={30} required
                    value={formData.degree} onChange={(e) => updateFormData(formData, setFormData, "degree", e.target.value)}
                />
            </div>
            <fieldset>
                <legend>PERIOD OF ATTENDANCE</legend>
                <div>
                    <label htmlFor="school_start_date">START DATE</label>
                    <input type="date" id="school_start_date" name="school_start_date" required
                        value={formData.schoolStartDate} onChange={(e) => updateFormData(formData, setFormData, "schoolStartDate", e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="school_end_date">END DATE</label>
                    <input type="date" id="school_end_date" name="school_end_date" required
                        value={formData.schoolEndDate} onChange={(e) => updateFormData(formData, setFormData, "schoolEndDate", e.target.value)}
                    />
                </div>
            </fieldset>
            <div className="button-container" id="second-but-container">
                <button type="button" onClick={() => decreaseCounter(displayed, setDisplayed)}>Previous</button>
                <button type="button" onClick={() => increaseCounter(displayed, setDisplayed)}>Next</button>
            </div>
        </form>
    );
}

function ThirdForm({displayed, setDisplayed, formData, setFormData}) {
    return (
        <form id="third-form">
            <div>
                <label htmlFor="company_name">COMPANY</label>
                <input type="text" id="company_name" name="company_name" maxLength={35}
                    value={formData.companyName} onChange={(e) => updateFormData(formData, setFormData, "companyName", e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="position_title">POSITION TITLE</label>
                <input type="text" id="position_title" name="position_title" maxLength={50}
                    value={formData.positionTitle} onChange={(e) => updateFormData(formData, setFormData, "positionTitle", e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="job_responsibilities">MAIN RESPONSABILITIES</label>
                <textarea name="job_responsibilities" id="job_responsibilities" rows={6} cols={30}
                    value={formData.jobResponsabilities} onChange={(e) => updateFormData(formData, setFormData, "jobResponsabilities", e.target.value)}
                ></textarea>
            </div>
            <fieldset>
                <legend>WORKING PERIOD</legend>
                <div>
                    <label htmlFor="job_start_date">START DATE</label>
                    <input type="date" id="job_start_date" name="job_start_date"
                        value={formData.jobStartDate} onChange={(e) => updateFormData(formData, setFormData, "jobStartDate", e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="job_end_date">END DATE</label>
                    <input type="date" id="job_end_date" name="job_end_date"
                        value={formData.jobEndDate} onChange={(e) => updateFormData(formData, setFormData, "jobEndDate", e.target.value)}
                    />
                </div>
            </fieldset>
            <div className="button-container" id="third-but-container">
                <button type="button" onClick={() => decreaseCounter(displayed, setDisplayed)}>Previous</button>
                <button type="button" className="submit-button" onClick={() => increaseCounter(displayed, setDisplayed)}>Submit</button>
            </div>
        </form>
    );
}

export default FormContainer;