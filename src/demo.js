import {
  getData,
  postData,
  putData,
  patchData,
  deleteData,
} from './main.js'

const baseUrl = 'https://jsonplaceholder.typicode.com'

const methodButtons = document.querySelectorAll('.method-button')
const requestForm = document.getElementById('request-form')
const resourceInput = document.getElementById('resource-input')
const resourceLabel = document.getElementById('resource-label')
const resourceHint = document.getElementById('resource-hint')
const bodyField = document.getElementById('body-field')
const bodyInput = document.getElementById('body-input')
const requestStatus = document.getElementById('request-status')
const activeMethodElement = document.getElementById('active-method')
const requestUrl = document.getElementById('request-url')
const responseOutput = document.getElementById('response-output')
const submitButton = requestForm.querySelector('[type="submit"]')

let activeMethod = 'GET'

const methodSettings = {
  GET: {
    resource: '/posts/1',
    label: 'Resource segment',
    hint: 'Enter an API segment, for example /posts/1.',
    hasBody: false,
  },
  POST: {
    resource: '/posts',
    label: 'Resource segment',
    hint: 'Enter an API segment, for example /posts.',
    hasBody: true,
  },
  PUT: {
    resource: '1',
    label: 'Resource ID',
    hint: 'Enter the ID of the resource to replace.',
    hasBody: true,
  },
  PATCH: {
    resource: '1',
    label: 'Resource ID',
    hint: 'Enter the ID of the resource to update.',
    hasBody: true,
  },
  DELETE: {
    resource: '1',
    label: 'Resource ID',
    hint: 'Enter the ID of the resource to delete.',
    hasBody: false,
  },
}

function getEndpoint(method, resource) {
  if (method === 'GET' || method === 'POST') {
    return `${baseUrl}${resource}`
  }

  return `${baseUrl}/posts/${resource}`
}

function updateRequestUrl() {
  requestUrl.textContent = getEndpoint(
    activeMethod,
    resourceInput.value.trim(),
  )
}

function setStatus(status, text) {
  requestStatus.textContent = text
  requestStatus.className = `status status--${status}`
}

function showResponse(result) {
  if (typeof result === 'string') {
    responseOutput.textContent = result
    return
  }

  responseOutput.textContent = JSON.stringify(result, null, 2)
}

function setMethod(method) {
  activeMethod = method

  const settings = methodSettings[method]

  methodButtons.forEach(button => {
    button.classList.toggle(
      'method-button--active',
      button.dataset.method === method,
    )
  })

  activeMethodElement.textContent = method
  resourceInput.value = settings.resource
  resourceLabel.textContent = settings.label
  resourceHint.textContent = settings.hint
  bodyField.classList.toggle('form-field--hidden', !settings.hasBody)

  setStatus('ready', 'Ready')
  responseOutput.textContent = 'Select a method and send a request.'

  updateRequestUrl()
}

function parseRequestBody() {
  try {
    return JSON.parse(bodyInput.value)
  } catch {
    throw new Error('Request body must contain valid JSON.')
  }
}

async function sendRequest() {
  const resource = resourceInput.value.trim()

  if (activeMethod === 'GET') {
    return getData(resource)
  }

  if (activeMethod === 'POST') {
    return postData(resource, parseRequestBody())
  }

  if (activeMethod === 'PUT') {
    return putData(resource, parseRequestBody())
  }

  if (activeMethod === 'PATCH') {
    return patchData(resource, parseRequestBody())
  }

  return deleteData(resource)
}

function isSuccessfulResult(result) {
  if (activeMethod === 'DELETE') {
    return result === true
  }

  return typeof result === 'object' && result !== null
}

methodButtons.forEach(button => {
  button.addEventListener('click', () => {
    setMethod(button.dataset.method)
  })
})

resourceInput.addEventListener('input', updateRequestUrl)

requestForm.addEventListener('submit', async event => {
  event.preventDefault()

  setStatus('loading', 'Loading')
  submitButton.disabled = true
  responseOutput.textContent = 'Sending request...'

  try {
    const result = await sendRequest()

    showResponse(result)

    if (isSuccessfulResult(result)) {
      setStatus('success', 'Success')
    } else {
      setStatus('error', 'Error')
    }
  } catch (error) {
    showResponse(error.message)
    setStatus('error', 'Error')
  } finally {
    submitButton.disabled = false
  }
})

requestForm.addEventListener('reset', () => {
  setTimeout(() => {
    setMethod('GET')
  })
})

setMethod('GET')
