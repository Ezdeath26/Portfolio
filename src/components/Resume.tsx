import Reveal from "./Reveal";

export default function Resume({ file }: { file: string }) {
  return (
    <section id="resume">
      <Reveal>
        <div className="head">
          <h2>Resume</h2>
        </div>
        <div className="pdf">
          <iframe src={`${file}#toolbar=0&navpanes=0&view=FitH`} title="Resume" />
        </div>
        <p className="pdfnote">
          Can’t see it on your phone? <a href={file} target="_blank" rel="noreferrer">Open the PDF</a>
        </p>
      </Reveal>
    </section>
  );
}