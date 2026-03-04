/**
 *  - SPDX-FileCopyrightText: Matthieu Le Corre <matthieu.lecorre@univ-nantes.fr>
 *  - SPDX-License-Identifier: AGPL-3.0-or-later
 */

import Vue from 'vue'
import { Header, registerFileListHeaders } from '@nextcloud/files'
import Readmemd from './view/Readmemd.vue'
import logger from './logger.js'

const ReadmemdView = Vue.extend(Readmemd)

__webpack_nonce__ = btoa(OC.requestToken) 			 		 // eslint-disable-line
__webpack_public_path__ = OC.linkTo('files_readmemd', 'js/') // eslint-disable-line

document.addEventListener('DOMContentLoaded', () => {

	logger.info('initializing for public page ...')

	let HeaderView
	let FooterView

	const ReadmeMDHeader = new Header({
		id: 'readmemd-public',
		order: 100,

		enabled(folder, view) {
			return view.id === 'files.public'
		},

		render(el, folder, view) {
			HeaderView = new ReadmemdView({
				data: {
					name: 'readmemd-header',
					zone: 'headermd',
					fileTableView: view,
					path: folder.path,
				},
			}).$mount(el)

			let footerElement = document.querySelector('.footermd')
			if (!footerElement) {
				footerElement = document.createElement('div')
				el.parentElement?.append(footerElement)
			}

			FooterView = new ReadmemdView({
				data: {
					name: 'readmemd-footer',
					zone: 'footermd',
					fileTableView: view,
					path: folder.path,
				},
			}).$mount(footerElement)
		},

		updated(folder) {
			HeaderView.$data.path = folder.path
			FooterView.$data.path = folder.path
		},
	})

	registerFileListHeaders(ReadmeMDHeader)

})
