// Utility function to submit forms without CORS issues
export function submitFormToGoogleScript(data: Record<string, string>, callback?: () => void) {
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

  // Create URL with parameters
  const params = new URLSearchParams(data)
  const fullUrl = `${GOOGLE_SCRIPT_URL}?${params.toString()}`

  console.log('📤 Submitting form data:', data)
  console.log('📤 URL:', fullUrl)

  // Create hidden iframe to submit form
  const iframe = document.createElement('iframe')
  iframe.style.display = 'none'
  iframe.src = fullUrl

  // Add to DOM
  document.body.appendChild(iframe)

  // Remove iframe after submission
  setTimeout(() => {
    document.body.removeChild(iframe)
    console.log('✅ Form submitted successfully')
    if (callback) callback()
  }, 2000)
}