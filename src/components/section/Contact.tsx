import BasicSection from "@/components/ui/BasicSection";

export default function Contact() {
    return (
        <BasicSection
            id="contact-section"
            number="05"
            title="Contact"
            layout="stacked"
            background="var(--inversed-background)"
            foreground="var(--inversed-foreground)"
        >
            <div style={{ color: "var(--inversed-foreground)" }}>
                <h2>Have a project or a role in<br></br> mind? Let's talk!</h2>
                <p>Phone: 123-456-7890</p>
                <p>Email: olenalastivka93@gmail.com</p>
            </div>
        </BasicSection>
    );
}