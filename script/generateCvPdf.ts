import { runScript } from '@naturalcycles/nodejs-lib/runScript'
import { fs2 } from '@naturalcycles/nodejs-lib/fs2'
import PDFKit from 'pdfkit'
import { cvLink } from '../app/utils/config.js'
import { experiences, education, contactItems } from '../app/utils/cvData.js'
import { periodString } from '../app/utils/date.js'
import { employmentPeriod } from '../app/utils/experience.js'

/**
 pnpm generate-cv-pdf
 */

const OUTPUT_PATH = `./public${cvLink}`
const ROLE_INDENT = 15

runScript(async () => {
  await createPdf()
  console.log(`PDF written to ${OUTPUT_PATH}`)
})

function createPdf(): Promise<void> {
  return new Promise((resolve, reject) => {
    const filteredContactItems = contactItems.filter(
      (item) => item.text !== 'Source',
    )

    const doc = new PDFKit()
    const writeStream = fs2.createWriteStream(OUTPUT_PATH)

    writeStream.on('finish', resolve)
    writeStream.on('error', reject)

    doc.pipe(writeStream)
    doc.image('./public/portrait-tall.jpeg', {
      fit: [200, 200],
    })
    doc.moveUp(10.8)
    doc
      .font('Helvetica-Bold')
      .fontSize(22)
      .text('CV - Patrik Hellberg Ramel', 230)
    doc.moveDown(0.5)
    doc.font('Helvetica').fontSize(18).text('Contact information')
    doc.moveDown(0.3)
    filteredContactItems.forEach((item) => {
      doc.fontSize(12).text(item.text, {
        link: item.link,
        underline: true,
      })
      doc.moveDown(0.3)
    })
    doc.fontSize(12).text('hellberg.io', {
      link: 'https://hellberg.io',
      underline: true,
    })
    doc.moveDown(0.3)
    doc.moveDown(2)
    doc.x = doc.page.margins.left
    doc
      .font('Helvetica')
      .fontSize(18)
      .text('Experience ', { continued: true, baseline: -1 })
      .fontSize(12)
      .font('Helvetica')
      .text('(References provided on request)')
    doc.moveDown(0.3)
    experiences.forEach((exp) => {
      const [newestRole] = exp.roles
      const hasSeveralRoles = exp.roles.length > 1
      const heading = hasSeveralRoles
        ? exp.company
        : `${newestRole.title} - ${exp.company}`
      doc.fontSize(14).text(`${heading}, ${employmentPeriod(exp)}`)
      doc.moveDown(0.3)
      doc.fontSize(12).text(exp.description)
      doc.moveDown(0.3)
      if (hasSeveralRoles) {
        doc.x += ROLE_INDENT
        exp.roles.forEach((role) => {
          doc.text(`${role.title}, ${periodString(role.start, role.end)}`)
          if (role.description) doc.text(role.description)
          doc.moveDown(0.3)
        })
        doc.x -= ROLE_INDENT
      } else if (newestRole.description) {
        doc.text(newestRole.description)
        doc.moveDown(0.3)
      }
      doc
        .font('Helvetica-Bold')
        .text('Skills used: ', { continued: true })
        .font('Helvetica')
        .text(exp.skills.join(', '))
      doc.moveDown(1.5)
    })
    doc.moveDown(0.3)
    doc
      .font('Helvetica')
      .fontSize(18)
      .text('Education ', { continued: true, baseline: -1 })
      .fontSize(12)
      .font('Helvetica')
      .text('(Certification provided on request)')
    education.forEach((exp) => {
      doc.fontSize(12).text(`${exp.title}, ${exp.institution} - ${exp.year}`)
      doc.moveDown(0.3)
    })
    doc.end()
  })
}
