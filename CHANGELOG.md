# Changelog

## [0.17.0](https://github.com/orbit-collective/orbit/compare/v0.16.0...v0.17.0) (2026-11-30)


### Features

* **export:** query user data for exports ([e162a71](https://github.com/orbit-collective/orbit/commit/e162a71391325568a9c2de8fe885d34d64456695))
* **export:** stream datasets as csv and json ([507b321](https://github.com/orbit-collective/orbit/commit/507b3213fbb7f87c50ad5733564261570996bcb6))
* **import:** import issues from csv and json files ([e40fe19](https://github.com/orbit-collective/orbit/commit/e40fe19b94ee77dcb6d2ea7e53008cf5c3841809))
* **settings:** enable the import and export tab ([f0ed424](https://github.com/orbit-collective/orbit/commit/f0ed424b086613160aafc19f377939a444ef56cc))
* **settings:** route import and export endpoints ([d457744](https://github.com/orbit-collective/orbit/commit/d4577447a8c237baff438a37b973643e7184a28e))
* **ui:** add AutoHeight atom and export icons ([afe6490](https://github.com/orbit-collective/orbit/commit/afe649051e5de4986f6017d37b8c9efb8d5db8ce))
* **ui:** add choice chips and date range picker ([5fe80ee](https://github.com/orbit-collective/orbit/commit/5fe80eec7470ea7fd6f9d56f9a7dde24488d9995))
* **ui:** add download button and archive stack ([31aad33](https://github.com/orbit-collective/orbit/commit/31aad335bd7e7d8208b1c9ca35d438162a720850))
* **ui:** add export button to activity feeds ([3538411](https://github.com/orbit-collective/orbit/commit/35384119827eba01de32eaa21fd27704f2f3021f))
* **ui:** add export data row ([d55f31b](https://github.com/orbit-collective/orbit/commit/d55f31bdded425ec49696418e54843cc8ede5515))
* **ui:** add export download helpers and hook ([eb373ce](https://github.com/orbit-collective/orbit/commit/eb373ce976c696904c4a175575f36f2f5bdfa5ce))
* **ui:** add import dropzone and column guide ([06c50f8](https://github.com/orbit-collective/orbit/commit/06c50f8a84c76d97adfa2fee501f250c75521b02))
* **ui:** add import stepper, review bar and success ([719641e](https://github.com/orbit-collective/orbit/commit/719641ef8488db2fd35026ee7fa3f2adab482592))
* **ui:** add issue import panel ([dd7d43d](https://github.com/orbit-collective/orbit/commit/dd7d43ddfff4e7689198fbaa7513aae8a4b01e42))


### Bug Fixes

* **automation:** truncate long rule names ([f4453cb](https://github.com/orbit-collective/orbit/commit/f4453cb1afd20690df4d8759a94dfcdb965e6d2a))
* **roles:** lay out group headers in two lines when narrow ([328665a](https://github.com/orbit-collective/orbit/commit/328665aedac9b5959055b2b94253b4797ba6a566))
* **roles:** translate label permissions ([cd7b808](https://github.com/orbit-collective/orbit/commit/cd7b808c4beca4adf379fd47ece214d4fda4e544))
* **roles:** wrap permission group headers ([ff3cf9c](https://github.com/orbit-collective/orbit/commit/ff3cf9c0bdb3b488edfc3b3d632d45adf51a4cba))
* **ui:** keep avatar rings round ([5fd2344](https://github.com/orbit-collective/orbit/commit/5fd23449e8668b595a5ec73f1e80f6d3ac291193))
* **ui:** stop toggle switches from shrinking ([180bf27](https://github.com/orbit-collective/orbit/commit/180bf27af6333963379cce384e185da29e16508a))

## [0.16.0](https://github.com/orbit-collective/orbit/compare/v0.15.4...v0.16.0) (2026-11-17)


### Features

* **github:** give the project page a development prop and an issue picker ([91dd444](https://github.com/orbit-collective/orbit/commit/91dd444327b75b39e3c7dce17a148fb23f6ceea4))
* **github:** link a pull request to several issues ([83be5ce](https://github.com/orbit-collective/orbit/commit/83be5ce3f6cf429932d1cb6cd9d4fa6fa55d310e))
* **github:** merge a pull request from the development view ([423ffb1](https://github.com/orbit-collective/orbit/commit/423ffb125573aab413f3fb73f9e476d9634d358c))
* **github:** serve a repository's GitHub issues to the development view ([5423c0f](https://github.com/orbit-collective/orbit/commit/5423c0f72bcd31205e735795aa4e6c89e3d34c55))
* **github:** serve the development view data to the browser ([6e083f5](https://github.com/orbit-collective/orbit/commit/6e083f50da9ec67dc5d8dee0750de16a546961fb))
* **live:** announce development changes over the project channel ([3a0725c](https://github.com/orbit-collective/orbit/commit/3a0725c604c30a250fa5c5a44a0a25585767cc60))
* **permissions:** add the github development view permissions ([79eb947](https://github.com/orbit-collective/orbit/commit/79eb947788b2dd10cd1364b2f1b4a9b1e8494759))
* **ui:** add the building blocks of the development view ([f3d0199](https://github.com/orbit-collective/orbit/commit/f3d0199480d4ffa29d125a6d4cfdf3547c46b867))
* **ui:** add the development view panels and dialogs ([7b6bdcd](https://github.com/orbit-collective/orbit/commit/7b6bdcdc4fe443fbfe9817d2a32f71ce31edf8bf))
* **ui:** add the settings and the incremental data hooks of the development view ([9746050](https://github.com/orbit-collective/orbit/commit/97460508a1612072131a07e30a3ae2e0875e5be5))
* **ui:** draw the pull request filters as icons ([6a2efbd](https://github.com/orbit-collective/orbit/commit/6a2efbda2719c8b208d899a9151162184c3bfe1f))
* **ui:** keep the development view live over Reverb ([6efc331](https://github.com/orbit-collective/orbit/commit/6efc331068003508511e7c7c29da9649b8ccb580))
* **ui:** let Pagination page a list in memory and look compact ([a0a3e06](https://github.com/orbit-collective/orbit/commit/a0a3e065e8dc733b3c1cac99214fb2ce22c3bf42))
* **ui:** list the repository's GitHub issues and branch from one in a click ([a75353b](https://github.com/orbit-collective/orbit/commit/a75353bc002a7858473dc26fd9e30c87c47cf088))
* **ui:** load the development view in pieces and make it configurable ([7420397](https://github.com/orbit-collective/orbit/commit/7420397fbeeafcc02d814cacb269dd989124bcf6))
* **ui:** merge a pull request from its detail ([5865cdb](https://github.com/orbit-collective/orbit/commit/5865cdb1bf55ed1aa0cb73b91bbb0a34bc16bed9))
* **ui:** open the development view from the project page ([ad29f60](https://github.com/orbit-collective/orbit/commit/ad29f600c3833e6678bcbcb6fe42171c2119c217))
* **ui:** redesign merging a pull request as its own card ([8b39187](https://github.com/orbit-collective/orbit/commit/8b3918703663192d9e32f9ff47e09e1d686019fc))


### Bug Fixes

* **github:** comment on a pull request when an issue is linked from the view ([5cc1506](https://github.com/orbit-collective/orbit/commit/5cc150675a7ca2b1dd2f2ad094e5cf00acf41aa1))
* **github:** read branches a page at a time with their real total ([5ec5f76](https://github.com/orbit-collective/orbit/commit/5ec5f76954dccaf1820259c74643225c865da790))
* **i18n:** call the development view "Rozwój" in Polish ([cbd79af](https://github.com/orbit-collective/orbit/commit/cbd79af3aa9b69dfc5b1315f5f4550f8b5f764f8))
* **ui:** make the compact Pagination answer to its own width ([3f5ad1a](https://github.com/orbit-collective/orbit/commit/3f5ad1a0ef60c933b86bfe585bf23aeb8ab58c87))
* **ui:** page through branches and pull requests in the development view ([607496f](https://github.com/orbit-collective/orbit/commit/607496f56f5651c9a86960e6457d67ec558ca8f2))
* **ui:** show skeletons instead of stale data in the development view ([0f2da3f](https://github.com/orbit-collective/orbit/commit/0f2da3f1be03b013fc80214d9b7896aba832f92d))


### Performance Improvements

* **github:** cache the development reads per kind and the checks per commit ([a4758e6](https://github.com/orbit-collective/orbit/commit/a4758e679139027032f0c86e3f33a1c575f6c607))
* **github:** read the development view in smaller, cheaper pieces ([2ab3c8a](https://github.com/orbit-collective/orbit/commit/2ab3c8ae835125347913b0608a93e935bf53344a))
* **ui:** read only what changed in the development view ([2878ecb](https://github.com/orbit-collective/orbit/commit/2878ecb3f4f5891b536487560686c2092487df7b))

## [0.15.4](https://github.com/orbit-collective/orbit/compare/v0.15.3...v0.15.4) (2026-11-16)


### Features

* **integrations:** a filters toggle and a list or grid layout ([cb8a186](https://github.com/orbit-collective/orbit/commit/cb8a1863f4ce969b36ed65cddbdb41d0535cf534))
* **integrations:** add a row variant to the integration card ([0695174](https://github.com/orbit-collective/orbit/commit/069517468040635e310e5502801328caf3da8526))
* **integrations:** add catalog ids and a cheap github check ([dc7c8aa](https://github.com/orbit-collective/orbit/commit/dc7c8aa5bab70baa1c215f70364999a8828013fa))
* **integrations:** add command palette commands ([fdeb80a](https://github.com/orbit-collective/orbit/commit/fdeb80ad39128f0ede4e607280319b50721ad58f))
* **integrations:** add full bleed option to integration detail ([a9eb7a8](https://github.com/orbit-collective/orbit/commit/a9eb7a8d769c53e5ae9e904122d4ad1dffed12d2))
* **integrations:** add search and state filter helpers ([30b1cab](https://github.com/orbit-collective/orbit/commit/30b1cab131be45c07dcd070682a67323c7262352))
* **integrations:** link each card to its own page ([7e9b2cf](https://github.com/orbit-collective/orbit/commit/7e9b2cf076ebedbf1fd6808de890dc2ae8b5c952))
* **integrations:** link import notifications to the page ([37af468](https://github.com/orbit-collective/orbit/commit/37af4685c20efdd000bbed5b1ca6a1809dda18f0))
* **integrations:** replace the modal with a page ([6be2305](https://github.com/orbit-collective/orbit/commit/6be2305acebc7e65f08ad4c5b575839586fb9d7c))
* **integrations:** search and filter the overview ([cc6e3c7](https://github.com/orbit-collective/orbit/commit/cc6e3c7de49c83558381f2f9fe75e8a606c1b516))
* **settings:** support pages below a settings tab ([f025e9f](https://github.com/orbit-collective/orbit/commit/f025e9fb6f7464034a95a46776e347169a392531))
* **ui:** add a DetailsTable molecule ([7b205da](https://github.com/orbit-collective/orbit/commit/7b205da3d8644563a66d9c17fe67bc65439678b9))
* **ui:** icon-only segments and a stored choice hook ([ef15c55](https://github.com/orbit-collective/orbit/commit/ef15c55bfc6d3ea25c2909b4196c3c309b479f66))
* **ui:** pass an accessible name through the Input ([c4359ac](https://github.com/orbit-collective/orbit/commit/c4359ac493d274b5d1fb02586e583fe9da6e77d3))


### Bug Fixes

* **integrations:** align the switch in the list rows ([a1c5e10](https://github.com/orbit-collective/orbit/commit/a1c5e10c34e6eebc6a59ec8e08f2a3b1f0d4f1f7))
* **integrations:** keep an integration page's state per project ([2e2ad5a](https://github.com/orbit-collective/orbit/commit/2e2ad5a5be8cbfe7c0247115fb2b2756b0b261a6))
* **integrations:** lay the grid out in columns of a capped width ([ffe81dd](https://github.com/orbit-collective/orbit/commit/ffe81dd4e8c9958d383620699d55defc7d664944))
* **integrations:** let the search and status filter wrap ([543d553](https://github.com/orbit-collective/orbit/commit/543d553a09a8b130dbfc3a95c20a67369be433be))
* **integrations:** put the page commands under Suggested ([5ea9426](https://github.com/orbit-collective/orbit/commit/5ea9426ffb3434a942dfed3c33dce19862be904f))
* **integrations:** read only the requested integration's settings ([c7b3bfc](https://github.com/orbit-collective/orbit/commit/c7b3bfc52a950d3e4775c80604011412387b2652))
* **integrations:** reload the enabled flag with the GitHub status ([79ce651](https://github.com/orbit-collective/orbit/commit/79ce651f14ded88a9db28aa80c3a6e15d2345e91))
* **integrations:** stop the commands re-registering in a loop ([885383c](https://github.com/orbit-collective/orbit/commit/885383c76492768031dfbbd3e2ecdd1bf0329471))
* **integrations:** tidy the keyboard and screen reader cues ([a34e3f7](https://github.com/orbit-collective/orbit/commit/a34e3f73e6ed77c793e8c86c50eac45d09f58b90))
* **ui:** keep the focus a palette command moved ([c9bcd9a](https://github.com/orbit-collective/orbit/commit/c9bcd9ae41d02c32f648772b036a1ab5bce3d543))
* **ui:** stop hover from scrolling the palette list ([c0859c2](https://github.com/orbit-collective/orbit/commit/c0859c2efa38345175bfc88846e7e22e33ac3823))


### Performance Improvements

* **integrations:** give each integration its own page ([349b1fc](https://github.com/orbit-collective/orbit/commit/349b1fc19dad89c16182ff8dc026275684345921))


### Miscellaneous Chores

* release 0.15.4 ([db3bf7b](https://github.com/orbit-collective/orbit/commit/db3bf7b828ddebbbc681fb6f5f43e8bfd27864b3))

## [0.15.3](https://github.com/orbit-collective/orbit/compare/v0.15.2...v0.15.3) (2026-11-15)


### Features

* **comments:** highlight mentions while typing ([d6ccd66](https://github.com/orbit-collective/orbit/commit/d6ccd66f4d21834044d35044a15c8794e03b3d52))
* **issue-types:** write templates in the rich editor ([95684f2](https://github.com/orbit-collective/orbit/commit/95684f203415a5a3139d15305c0353e3e918a646))
* **issues:** add "/" block menu to description ([f18dee3](https://github.com/orbit-collective/orbit/commit/f18dee3d48ee15d7ff609653fa7a8ff5a5b33aa7))
* **issues:** add field variant to markdown editor ([ef4f623](https://github.com/orbit-collective/orbit/commit/ef4f62302cd2072a358d92f9b5c16eabd938c0ce))
* **issues:** add formatting toolbar to editor ([bc9a253](https://github.com/orbit-collective/orbit/commit/bc9a2530855ac67e263645cd64f0b2cf6afc92fa))
* **issues:** save description with buttons ([5ce3302](https://github.com/orbit-collective/orbit/commit/5ce33022c1a629a04ba22bccbb60013f256de2a7))


### Bug Fixes

* **issues:** add a link at the caret next to an existing one ([f7c7a62](https://github.com/orbit-collective/orbit/commit/f7c7a62db4c2b17735c385ec37ab72bf54104898))
* **issues:** close and reposition the "@" and "#" menus ([1974a66](https://github.com/orbit-collective/orbit/commit/1974a662bad9c034cfa4e4f7e7830269fea792ee))
* **issues:** close the "/" menu and Escape correctly ([e89ffe8](https://github.com/orbit-collective/orbit/commit/e89ffe843922f9920e9124c2ad88a34a766ab6e2))
* **issues:** keep columns aligned for rowspan tables on save ([5f731d2](https://github.com/orbit-collective/orbit/commit/5f731d2f9367a3db07e1ba4a24c046a4506720c0))
* **issues:** keep tables and text safe on save ([1452e19](https://github.com/orbit-collective/orbit/commit/1452e19d53377e75c32613cf67ccaee4c231601a))
* **ui:** let an open suggestion list own Escape in modals ([e5ef0d0](https://github.com/orbit-collective/orbit/commit/e5ef0d0cd62e16640e3f8b731f44dc06f0a9796a))
* **ui:** show the member count once on roles ([98e6602](https://github.com/orbit-collective/orbit/commit/98e6602b330c7efdef7e99ac3e10b5fd131ed9cd))


### Miscellaneous Chores

* release 0.15.3 ([9c2038b](https://github.com/orbit-collective/orbit/commit/9c2038bbcffc3515c299499776da647e0ce073c1))

## [0.15.2](https://github.com/orbit-collective/orbit/compare/v0.15.1...v0.15.2) (2026-11-15)


### Features

* **ui:** add user preview card on avatar hover ([75b9098](https://github.com/orbit-collective/orbit/commit/75b90988a0fb858a3cc35ffdbbf4e350bf627c3b))
* **ui:** show user preview on member and assignee avatars ([a612bf5](https://github.com/orbit-collective/orbit/commit/a612bf57c5faeac22b44d6f99571f049583f7f79))
* **users:** add user preview endpoint ([e2f05e8](https://github.com/orbit-collective/orbit/commit/e2f05e801903bc52a5578979e2ca9068e205bca1))


### Bug Fixes

* **ui:** move avatar preview into UserAvatar molecule ([5155c6c](https://github.com/orbit-collective/orbit/commit/5155c6cda26b337cc9b66a646f3e756f37b7f80e))
* **ui:** open one user preview per badge on focus ([586293d](https://github.com/orbit-collective/orbit/commit/586293dddc14751d07e321a74330d69baf2770bd))


### Miscellaneous Chores

* release 0.15.2 ([7db68ca](https://github.com/orbit-collective/orbit/commit/7db68ca8326521839019b42d5a045cf85b6cd83c))

## [0.15.1](https://github.com/orbit-collective/orbit/compare/v0.15.0...v0.15.1) (2026-11-13)


### Features

* **i18n:** add language selection to global commands ([555a3ea](https://github.com/orbit-collective/orbit/commit/555a3ea0a0a85e7f7e4210c630cfb19511194a72))
* **i18n:** add language switcher to sidebar and preferences ([1013847](https://github.com/orbit-collective/orbit/commit/1013847de3e4c89ba047f17db5049aa3334bfbc2))
* **i18n:** add locale middleware and switch route ([c026db7](https://github.com/orbit-collective/orbit/commit/c026db7c947c8e4a355cc0cde62af5e0c04bfbcc))
* **i18n:** implement locale cookie handling and storage ([2289dc5](https://github.com/orbit-collective/orbit/commit/2289dc5bbeb31bece5136c452c097b59911a4cd1))
* **i18n:** reorder settings option in sidebar ([33d70fe](https://github.com/orbit-collective/orbit/commit/33d70fe8cd25007e68ef7bbe48192a15a97219a4))
* **i18n:** set up the translation provider and lang files ([6c38a17](https://github.com/orbit-collective/orbit/commit/6c38a17934c6aa275e6b00bfb90bb23047010ea3))
* **i18n:** translate account settings ([6b21a56](https://github.com/orbit-collective/orbit/commit/6b21a5678a6ada80af490e14341e1b166f1590b5))
* **i18n:** translate atoms and molecules A-C ([5338c6f](https://github.com/orbit-collective/orbit/commit/5338c6ffdeb919195a60cdcd77ed7ee8da4a080e))
* **i18n:** translate dashboard, palette and developer portal ([9cc97b6](https://github.com/orbit-collective/orbit/commit/9cc97b62ef565e466f272e02a78e7a8ee65876eb))
* **i18n:** translate hooks, utils, types and contexts ([1fe545f](https://github.com/orbit-collective/orbit/commit/1fe545f2607c08f549170f568dcd4ddb3c8108ca))
* **i18n:** translate issue boards, tables and calendar ([f0166fc](https://github.com/orbit-collective/orbit/commit/f0166fc8503b452a9aa297c35a4cfb3a2cc940f6))
* **i18n:** translate list rows, modals, tour and shortcuts ([289f63e](https://github.com/orbit-collective/orbit/commit/289f63e05adebac64c5186a0ed6d48c4ac497cc1))
* **i18n:** translate molecules D-L ([a69ce01](https://github.com/orbit-collective/orbit/commit/a69ce01d8be6f7b38b11f16daddfc623acf17567))
* **i18n:** translate molecules M-Z ([5efac7a](https://github.com/orbit-collective/orbit/commit/5efac7a65705d7fc374ed3508bd679f64bc3d1f0))
* **i18n:** translate pages and layouts ([2201a07](https://github.com/orbit-collective/orbit/commit/2201a0752e9a6bfa1c1e32d6f7a8805db31e59b8))
* **i18n:** translate workspace settings ([08bddce](https://github.com/orbit-collective/orbit/commit/08bddce382506926e6ca4dc5c9ec82341198c025))
* **i18n:** update translation documentation and add new guides ([87ea887](https://github.com/orbit-collective/orbit/commit/87ea8873e30885c6ff6e249610b74fa22b38e846))


### Bug Fixes

* **dashboard:** translate color choices by shared ids ([9928e0e](https://github.com/orbit-collective/orbit/commit/9928e0e314e6358a63c80aab0e5367eeefff68f7))
* **dashboard:** translate the widget catalog by id ([3e039d4](https://github.com/orbit-collective/orbit/commit/3e039d4981f64996a782735267740e68d2cc28d2))
* **i18n:** keep the app mounted while a language loads ([885dcd7](https://github.com/orbit-collective/orbit/commit/885dcd7ca259d6aa59a525bc6fdee47c9c938ed5))
* **i18n:** use the language plural rules for Polish ([bff4e44](https://github.com/orbit-collective/orbit/commit/bff4e449e0cc3e22bc23c1b738b36e0f8bdc8174))
* **ui:** focus the flyout when the keyboard enters it ([059386f](https://github.com/orbit-collective/orbit/commit/059386f21aaaef3d210350c7729dc8092d30be3f))


### Miscellaneous Chores

* release 0.15.1 ([213a693](https://github.com/orbit-collective/orbit/commit/213a693eebca9fcf8bfc70f1cf6980d451683ecb))

## [0.15.0](https://github.com/orbit-collective/orbit/compare/v0.14.2...v0.15.0) (2026-11-12)


### Features

* **errors:** render 403, 404, 500 and 503 as the error page ([59181d1](https://github.com/orbit-collective/orbit/commit/59181d175c77cf4902fd99792fe81e3fcb3243b0))
* **ui:** add the Errors/Error page ([0053b27](https://github.com/orbit-collective/orbit/commit/0053b27ec0d9226c707839f7b0d6fb47688d8943))
* **ui:** add the ErrorScreen organism ([71c941f](https://github.com/orbit-collective/orbit/commit/71c941f66c1f32db5b6efdf07b1bf7b4bc27f659))


### Bug Fixes

* **errors:** render the error page in maintenance mode ([73b22f5](https://github.com/orbit-collective/orbit/commit/73b22f55764776aa99e5fab53cf515021e48f066))

## [0.14.2](https://github.com/orbit-collective/orbit/compare/v0.14.1...v0.14.2) (2026-11-12)


### Bug Fixes

* **docker:** stop the backup container on SIGTERM ([8ad7a2a](https://github.com/orbit-collective/orbit/commit/8ad7a2a0fe1e4c3517450a21b50b3c85b31e341e))
* **hooks:** stop archiving the removed tailwind.config.js in pre-push ([ebd764f](https://github.com/orbit-collective/orbit/commit/ebd764f9feccd3e65132d3e2606e7cab07d57810))
* **live:** retry the socket libraries after a failed download ([10a4979](https://github.com/orbit-collective/orbit/commit/10a49798f8753678a29b455a01f6e4da084f7194))
* **ui:** show the fallback icon when the full icon set fails to load ([44c5919](https://github.com/orbit-collective/orbit/commit/44c5919fb8b055169ccb1b03f58c1dfa373ee533))


### Performance Improvements

* **docker:** probe redis every second while it starts ([53d4e6a](https://github.com/orbit-collective/orbit/commit/53d4e6aad50354cc883ba173ad357d54c00d6ac7))
* **live:** load laravel-echo and pusher-js after the first render ([89030bf](https://github.com/orbit-collective/orbit/commit/89030bf773bc833d4bdb463150d9c90eefa6b9fb))
* **ui:** keep Sentry and page tests out of the first bundle ([f582a35](https://github.com/orbit-collective/orbit/commit/f582a35976f3c248906d34e64eab48b0747d17d7))
* **ui:** load the full lucide icon set on demand ([f7dfdf9](https://github.com/orbit-collective/orbit/commit/f7dfdf9572405f53d39e2f1b16725843fad06567))
* **ui:** self-host Poppins instead of Google Fonts ([d4ade22](https://github.com/orbit-collective/orbit/commit/d4ade22f0cf7f48c59b3fab77cc8c50ae8e26aaf))
* **ui:** serve the logos as 128 px WebP ([923bb0a](https://github.com/orbit-collective/orbit/commit/923bb0a0adc5333f5787b4607b76804fce2ff990))
* **vite:** cut dev-server and test CPU usage ([08e8f79](https://github.com/orbit-collective/orbit/commit/08e8f79b58af69eecf0c22f4160e6fe5006077e3))

## [0.14.1](https://github.com/orbit-collective/orbit/compare/v0.14.0...v0.14.1) (2026-11-10)


### Features

* **dashboard:** add helpers for due dates, issue lists and greetings ([7c22f8c](https://github.com/orbit-collective/orbit/commit/7c22f8c889750b088b8ce1e04287f9ee0652ca4d))
* **dashboard:** add nine widgets to the catalog ([65191cf](https://github.com/orbit-collective/orbit/commit/65191cf3e47fdf445358264b0891f1594a03d8f4))
* **dashboard:** add the my issues and deadlines cards ([b366c5d](https://github.com/orbit-collective/orbit/commit/b366c5d2fa8fdd97e2f6b485c122d5d29e732f93))
* **dashboard:** add the week summary, quick actions and welcome cards ([09bb6a4](https://github.com/orbit-collective/orbit/commit/09bb6a4634ddcd785a5392d57f84c182ba3c4fdf))
* **dashboard:** count overdue, due soon and assigned issues and list issues for widgets ([ba99f9f](https://github.com/orbit-collective/orbit/commit/ba99f9f1d1aa14a9d40f32fe2b5547cbaad41d24))
* **dashboard:** put the new widgets on the dashboard ([ae5f753](https://github.com/orbit-collective/orbit/commit/ae5f7536bb3460677cdba97cc0734b2281671a33))
* **ui:** add DueChip and DashboardIssueRow ([2898d3e](https://github.com/orbit-collective/orbit/commit/2898d3ed847ef5f77daebe4597fd7f4ef34e4236))


### Bug Fixes

* **dashboard:** keep dates and days right in the cards ([0a6902f](https://github.com/orbit-collective/orbit/commit/0a6902f3b48697a66c84ed870e3291021dd4b5f3))
* **dashboard:** keep the rows the browser filters and sorts by ([0a1df35](https://github.com/orbit-collective/orbit/commit/0a1df35a3ec0ddad74cd2b3d47302f947a08fee1))
* **dashboard:** scroll issue types and add week hover labels ([f1c79ed](https://github.com/orbit-collective/orbit/commit/f1c79edde8b88e49698846d72eff5d3ae8929663))


### Miscellaneous Chores

* release 0.14.1 ([7e7648d](https://github.com/orbit-collective/orbit/commit/7e7648db73c001bb3b7f877b6447338b5710c241))

## [0.14.0](https://github.com/orbit-collective/orbit/compare/v0.13.1...v0.14.0) (2026-11-09)


### Features

* **dashboard:** add a Saved tab to the editor ([bb6da41](https://github.com/orbit-collective/orbit/commit/bb6da419de0056c9c73735b36d5886fbea79aa1a))
* **dashboard:** add button to open dashboard editor ([0a7ba93](https://github.com/orbit-collective/orbit/commit/0a7ba9354cff3397e148ad163fca8c9a0811bd27))
* **dashboard:** add layout service and repository ([e082a03](https://github.com/orbit-collective/orbit/commit/e082a03853eb558b5e0c93e7e93079319fbd0eb7))
* **dashboard:** add layout types and helpers ([56066bb](https://github.com/orbit-collective/orbit/commit/56066bbf9dc204ac68cf2e0e7af8c0038bb48ef9))
* **dashboard:** add per-user dashboard layout storage ([95d01f2](https://github.com/orbit-collective/orbit/commit/95d01f2422bc3219052dd3c428ce5b28fcac1c1d))
* **dashboard:** add styles and options to every widget ([9383b8f](https://github.com/orbit-collective/orbit/commit/9383b8f805e2dfa55092005481a0adaec595c118))
* **dashboard:** add widget catalog ([4bf5104](https://github.com/orbit-collective/orbit/commit/4bf510436ed0f2fa09f154666c22115d3700b069))
* **dashboard:** add widget components ([85b9812](https://github.com/orbit-collective/orbit/commit/85b9812618bbcec1696d44ebb615cd3e3f3afc20))
* **dashboard:** add widget drag frame and editor bar ([195d1a0](https://github.com/orbit-collective/orbit/commit/195d1a0c64999f084176f3aa503ae918e03b2e8b))
* **dashboard:** add widget grid and editor panel ([7446225](https://github.com/orbit-collective/orbit/commit/74462252e24da1aa01cf7a5f86040fb03a953318))
* **dashboard:** animate the editor ([a7babf7](https://github.com/orbit-collective/orbit/commit/a7babf794826f7902755d16cdd0d84a1e4fbbf1d))
* **dashboard:** animate the editor panel and the widgets in it ([c9dc0a7](https://github.com/orbit-collective/orbit/commit/c9dc0a7e4227934eb1aa7162dbc3daacfce4caaa))
* **dashboard:** draw layout previews as the layouts are ([d31fa5b](https://github.com/orbit-collective/orbit/commit/d31fa5b7313fb061e952afc56bc6efefc43f0c7e))
* **dashboard:** draw the new widget styles and options ([6783744](https://github.com/orbit-collective/orbit/commit/6783744c6634c6c8fd04e281ee22cd3855a78997))
* **dashboard:** edit saved layouts and pick colors ([57f0ea0](https://github.com/orbit-collective/orbit/commit/57f0ea0cf855aece5c9e2f3faa1466ffc8161fb6))
* **dashboard:** edit saved layouts and pick colors with swatches ([b1f4ccb](https://github.com/orbit-collective/orbit/commit/b1f4ccba4381be0330f717fcfda2b2ff113796df))
* **dashboard:** keep named layouts per user ([bdd9a7d](https://github.com/orbit-collective/orbit/commit/bdd9a7d149d99d93f966c0a6272af0665d889b1e))
* **dashboard:** make the dashboard page editable ([88c2fb4](https://github.com/orbit-collective/orbit/commit/88c2fb43ff12895dbf3e1556090058d4f44fbe3c))
* **dashboard:** refresh only the data that is loaded ([3b1b1a8](https://github.com/orbit-collective/orbit/commit/3b1b1a891a6da6b5468fdb08fb7e15ce2ef914d3))
* **dashboard:** resize widgets to any size with snap ([b8c55fa](https://github.com/orbit-collective/orbit/commit/b8c55faddbb4a3d7634830e39c3a60c19bfba492))
* **dashboard:** save layouts and send only needed data ([b695078](https://github.com/orbit-collective/orbit/commit/b695078082cc66152121ccb5020c44b56d0d8394))
* **hooks:** add useElementWidth ([91f23c0](https://github.com/orbit-collective/orbit/commit/91f23c0785a535d884253e4d2bc2a9e1b7c8cbde))
* **hooks:** add useMediaQuery ([7e60c34](https://github.com/orbit-collective/orbit/commit/7e60c34d772f144f409f82f357b2d15e70a40696))
* **ui:** add ColorSwatches atom ([e83b221](https://github.com/orbit-collective/orbit/commit/e83b2218813e564391bee6c1d2d5bcd8aa121849))
* **ui:** add SegmentedControl atom ([4c665d7](https://github.com/orbit-collective/orbit/commit/4c665d7fc01c4f4ff968481e84312393e3c9a182))
* **ui:** slide the pill of SegmentedControl ([8a3f827](https://github.com/orbit-collective/orbit/commit/8a3f827ad6792d46a7c82fa378ccb79096f30afd))


### Bug Fixes

* **dashboard:** center the points of the trend line on the line ([88ff895](https://github.com/orbit-collective/orbit/commit/88ff895da695ce3f13640bd0773ad7fb8334b871))
* **dashboard:** draw the trend line properly ([04038a5](https://github.com/orbit-collective/orbit/commit/04038a505030a9b9d6b2d0d60c20b83921c7538b))
* **dashboard:** draw widgets as they are while editing ([3bc9259](https://github.com/orbit-collective/orbit/commit/3bc9259ba95e2ecdcedc57dac7be981d035ba77e))
* **dashboard:** harden saved layouts and layout requests ([59c15b8](https://github.com/orbit-collective/orbit/commit/59c15b8d256cf8a1011ca6ec63e2867dd210f3da))
* **dashboard:** keep layout previews small and gray ([970a99a](https://github.com/orbit-collective/orbit/commit/970a99aa36a90feb72950be3460da5b6b013332e))
* **dashboard:** let widgets fill the height they are given ([d77aa62](https://github.com/orbit-collective/orbit/commit/d77aa62852a2bfed1e1202fd39aac7366f4955eb))
* **dashboard:** make the editor usable on small screens ([87521bc](https://github.com/orbit-collective/orbit/commit/87521bc32189b8817d161afd12280997115af5a6))
* **dashboard:** make the glass stat style look like glass ([19bd2fd](https://github.com/orbit-collective/orbit/commit/19bd2fd9648df9171b6edb6d14afca5207d0f4d8))
* **dashboard:** make the widget editor friendlier to touch, keyboard and small widgets ([6676626](https://github.com/orbit-collective/orbit/commit/6676626a4896f24785fe2fb28b1309ab3fbdc1c7))
* **dashboard:** resize only the edge that is dragged ([5e986a7](https://github.com/orbit-collective/orbit/commit/5e986a7370cf710efcecb6a9c9f0b6e28373751f))
* **dashboard:** size layout previews by their measured width ([bda3a20](https://github.com/orbit-collective/orbit/commit/bda3a20cb10961ea7444cbc91fd52ad70b5e5c55))

## [0.13.1](https://github.com/orbit-collective/orbit/compare/v0.13.0...v0.13.1) (2026-11-07)


### Features

* **activity:** animate activity log items ([c9df25c](https://github.com/orbit-collective/orbit/commit/c9df25c645b851ecca31d96c5dee4ffab7f7bd62))
* **dashboard:** animate the completion, priority and trend charts ([ea5b84e](https://github.com/orbit-collective/orbit/commit/ea5b84e9c5c551a0a11f78a52cd6567fd4634e58))
* **dashboard:** animate the Dashboard page ([96dadd3](https://github.com/orbit-collective/orbit/commit/96dadd352bf6e52d4a03f261546e099d053d6f81))
* **issues:** animate comments and sub-issues ([5de8e0a](https://github.com/orbit-collective/orbit/commit/5de8e0aba44b164c8b81368ee3dcb401441da67b))
* **issues:** animate the calendar view and deadlines panel ([40bbbc5](https://github.com/orbit-collective/orbit/commit/40bbbc5aad101990e8d78aedd0225b1a13efc1f0))
* **issues:** animate the issue page and its loading states ([992b1aa](https://github.com/orbit-collective/orbit/commit/992b1aa5733866d6eae0699a9eb3f58cc35efd6b))
* **issues:** animate the list and board views ([ea66a7d](https://github.com/orbit-collective/orbit/commit/ea66a7d8ae485e38c0671f207cecd23d03036082))
* **issues:** fade views in when switching ([f28b946](https://github.com/orbit-collective/orbit/commit/f28b9463ef159b6d229b39a6ad6be53e7f908868))
* **notifications:** animate the notifications popup ([39e43f4](https://github.com/orbit-collective/orbit/commit/39e43f42e8f4daa6360898ee725052989e18a1dd))
* **preferences:** add a Reduced Motion setting that turns all animations off ([eba3d7b](https://github.com/orbit-collective/orbit/commit/eba3d7bf492babb9c340ee558ba3c34bf4419f03))
* **projects:** animate the Projects page and its cards ([76514cb](https://github.com/orbit-collective/orbit/commit/76514cbb0df7cf0d7c57fec8e0ce98aa0c6efbc8))
* **settings:** animate the Automation workspace and fold its panels ([f6e252c](https://github.com/orbit-collective/orbit/commit/f6e252cc2de53c47f6ae81c7fc0e99b0863b3eef))
* **settings:** animate the Integrations tab and fold its panels ([63fa042](https://github.com/orbit-collective/orbit/commit/63fa04297eeb519ee2197133a06e4e03c142fb66))
* **settings:** animate the permission groups of a role ([7e34344](https://github.com/orbit-collective/orbit/commit/7e343447287dc3d6aa71b81ceb8b487d505339b1))
* **settings:** bring the profile previews and avatar library to life ([0a11869](https://github.com/orbit-collective/orbit/commit/0a11869aee68138b2a57a522af35c76e69951f65))
* **settings:** count every number in the settings tabs ([255c0fe](https://github.com/orbit-collective/orbit/commit/255c0fe13a5de27022152ac508846a01f69e8bb6))
* **settings:** draw the profile preview lines and document the new motion ([95669f7](https://github.com/orbit-collective/orbit/commit/95669f74ef48822f68bc3f64e35e5309e42b70c7))
* **settings:** fold and animate the Preferences panels ([b1cba1a](https://github.com/orbit-collective/orbit/commit/b1cba1a0f77d7558fb11e7983ad0bb6f92e40a7e))
* **settings:** fold the Issue Types catalog and animate its rows ([2d4c1c7](https://github.com/orbit-collective/orbit/commit/2d4c1c7f59f0410db92fa87e871e289a0fc69d9d))
* **settings:** fold the Labels panel and animate its rows ([7b8d254](https://github.com/orbit-collective/orbit/commit/7b8d254feec250a2fb82d6779a7e674338e975d1))
* **settings:** fold the Members panels and animate people and numbers ([9a599ed](https://github.com/orbit-collective/orbit/commit/9a599ed3006cdb675c7874608864cd061a6c6fa1))
* **settings:** fold the Notifications panels and animate the type rows ([c9e3c2e](https://github.com/orbit-collective/orbit/commit/c9e3c2eb83df26b29ed58651b90c97ebd248908d))
* **settings:** fold the Priorities scale and animate its rows ([83b5bcd](https://github.com/orbit-collective/orbit/commit/83b5bcd298046525e197b2b011a1da6d9f383962))
* **settings:** fold the Profile panels and unfold the avatar library ([de1ac57](https://github.com/orbit-collective/orbit/commit/de1ac5745ba6045be8d435270ab669340b87c3d2))
* **settings:** fold the Roles panels and animate roles and numbers ([4e9da4d](https://github.com/orbit-collective/orbit/commit/4e9da4de310c2085b08f4c25ab24bfc3f4075643))
* **settings:** fold the Security panels and animate sessions ([442a2a9](https://github.com/orbit-collective/orbit/commit/442a2a9b0ee7521decf9fc16545170e85883f40d))
* **settings:** glide the role list highlight between roles ([2d6c4ac](https://github.com/orbit-collective/orbit/commit/2d6c4acd17ca327a46820983e3077571d7fdd0f7))
* **settings:** glide the selection frame between option cards ([5ac0eee](https://github.com/orbit-collective/orbit/commit/5ac0eeea0a49ef475ee99d54be74b4336bea0519))
* **settings:** let the inline editors rise into their rows ([b2756fd](https://github.com/orbit-collective/orbit/commit/b2756fd85edb66870ff382fc39c239ed5c1388f4))
* **settings:** make the issue view mock-ups draw themselves ([e4006ef](https://github.com/orbit-collective/orbit/commit/e4006efec4572a6ca2d68989ad0419c1b2f8a710))
* **settings:** make the shared project panels foldable ([b1eb9e5](https://github.com/orbit-collective/orbit/commit/b1eb9e5e988b01bf22f999001b645eae694aab3b))
* **settings:** remember which panels of a settings page are folded ([d3e5b48](https://github.com/orbit-collective/orbit/commit/d3e5b485cbbf40080bf90bc31cef774c1bfaa5b0))
* **settings:** stagger settings pages in and offer Collapse all ([5b0e072](https://github.com/orbit-collective/orbit/commit/5b0e0723c2601a8c3afcdc32707567846f0c9c99))
* **settings:** swap the profile save state with motion ([392329d](https://github.com/orbit-collective/orbit/commit/392329d6bfc7e5e999bb98e0226729ea76c78c0d))
* **ui:** add a Skeleton placeholder that breathes while content loads ([a11974d](https://github.com/orbit-collective/orbit/commit/a11974d2128dbf6091b1236da2e516ff2f88d044))
* **ui:** add PageStage and PageSection for staggered page content ([88d8758](https://github.com/orbit-collective/orbit/commit/88d87585133427fc2c380078fed340f92839ee1f))
* **ui:** add PreviewMotion for mock-ups that draw themselves ([de45a51](https://github.com/orbit-collective/orbit/commit/de45a51942050ff454de334107048428c00fe19b))
* **ui:** add RowReveal for list rows and cards that rise in ([fbb5fef](https://github.com/orbit-collective/orbit/commit/fbb5fef42c045b14891ee0c7f4b5a3b4a34efa7d))
* **ui:** draw progress rings and count their numbers ([a83b7ef](https://github.com/orbit-collective/orbit/commit/a83b7efbeb2b4889a10511058fb2e63ced58aa10))
* **ui:** extract CollapseAllButton from the Developer Portal ([4867971](https://github.com/orbit-collective/orbit/commit/48679719c846f00b8e8cbc9a2defe2f7c208d025))
* **ui:** give pickable cards and toggles a physical feel ([1e1f45e](https://github.com/orbit-collective/orbit/commit/1e1f45ee0dcf70b32725c859ca0464f6d6eeed6d))
* **ui:** let a SettingsPanel fold by id and rise into the page ([efe812d](https://github.com/orbit-collective/orbit/commit/efe812d23c05094a4ab95917b3c98bfc62796550))
* **ui:** make every settings panel row rise in ([69c3746](https://github.com/orbit-collective/orbit/commit/69c37469d19e6b856f432dd4534da78d19d418bc))
* **ui:** press-in and focus ring on every Button ([8b42422](https://github.com/orbit-collective/orbit/commit/8b42422a3f95800096a6d5db89897fd66e03d33e))
* **ui:** replay page animations when Refresh is pressed ([25c9a55](https://github.com/orbit-collective/orbit/commit/25c9a5515843034ec415e37b06b6fa369d20f096))


### Bug Fixes

* **issues:** keep deadline rows inside the panel width ([1a7fe5d](https://github.com/orbit-collective/orbit/commit/1a7fe5d6a002249a32f16c681231f2b9e223c196))
* **issues:** keep the board scroll position when Refresh is pressed ([eddde38](https://github.com/orbit-collective/orbit/commit/eddde383685db03098fc01d6a69175872aedea57))
* **ui:** keep a folded panel's nested controls out of the tab order ([0e2e9f2](https://github.com/orbit-collective/orbit/commit/0e2e9f2d5ea438cb6277d0ce4795586eb39c5601))
* **ui:** keep cards stretched to their grid cell inside RowReveal ([afbd2cd](https://github.com/orbit-collective/orbit/commit/afbd2cd9d2d245e91c855f533a2aea42f355f21f))
* **ui:** make Reduced Motion also stop CSS transform movement ([c126a90](https://github.com/orbit-collective/orbit/commit/c126a906e9d717572fead8caef589eaaf517a0a2))


### Miscellaneous Chores

* release 0.13.1 ([13ea6b7](https://github.com/orbit-collective/orbit/commit/13ea6b7977308045ca31c99a56a5cd68a82d2dad))

## [0.13.0](https://github.com/orbit-collective/orbit/compare/v0.12.0...v0.13.0) (2026-11-05)


### Features

* **developer:** add Developer Portal and sidebar entry ([0d6129a](https://github.com/orbit-collective/orbit/commit/0d6129aa2898cb4227240153b7ca20f6f16d91b8))
* **developer:** add Developer Portal frontend types ([7f9ad9e](https://github.com/orbit-collective/orbit/commit/7f9ad9e74dc308ee9077a42b16e3a9263756638d))
* **developer:** add portal totals and paginated lists ([e2a404e](https://github.com/orbit-collective/orbit/commit/e2a404e0e443d43157b0e789453c3791f58128ec))
* **developer:** add uptime helpers for containers ([1f886a5](https://github.com/orbit-collective/orbit/commit/1f886a5c5060683491147f4a8d6dbab8a9323ff8))
* **developer:** animate and focus-ring the portal sections ([d7fc40d](https://github.com/orbit-collective/orbit/commit/d7fc40de53d4fc65c839e1b28b69ec6c737baa16))
* **developer:** assemble the Developer Portal tab ([7b69b32](https://github.com/orbit-collective/orbit/commit/7b69b32525c2db369b0580b8183a7741b491e660))
* **developer:** fold portal sections and remember the choice ([98c91ba](https://github.com/orbit-collective/orbit/commit/98c91ba1053a57eef5e5ba14d2d5a48d4ad842f3))
* **developer:** gate Developer Portal on APP_ENV=local ([aab7e45](https://github.com/orbit-collective/orbit/commit/aab7e45fd1ae90a457ac4bb13a0b2c917a0a2976))
* **developer:** give the portal a choreographed entrance and Badge statuses ([a5b59eb](https://github.com/orbit-collective/orbit/commit/a5b59eb4ac0db3eff92a1d168d8e5c62bfcfc632))
* **developer:** hide portal tab unless available ([f2e8b34](https://github.com/orbit-collective/orbit/commit/f2e8b34e99da8b4f69b07d4c5e7a3f81b5e9ca63))
* **developer:** list users and projects in the portal ([644a6e4](https://github.com/orbit-collective/orbit/commit/644a6e4140ae37fa56179a02a6a6c8e1b5df3dd2))
* **developer:** mount the Docker socket into the app container ([4bfc794](https://github.com/orbit-collective/orbit/commit/4bfc794df3bc20cf6e9e321c09cb2c21fc05efaa))
* **developer:** open a container for its details and live logs ([650491a](https://github.com/orbit-collective/orbit/commit/650491a3d09007ebf23b02ae04511a55a82de197))
* **developer:** page through recent errors in the portal ([6c07cc9](https://github.com/orbit-collective/orbit/commit/6c07cc9b0eafbe4a652fb57ca8d0fa2036165ccb))
* **developer:** paginate the recent errors list ([be0c79b](https://github.com/orbit-collective/orbit/commit/be0c79b96e9da1034eff2bce9e2dda734c13925e))
* **developer:** read container uptime from Docker ([fa5b1ae](https://github.com/orbit-collective/orbit/commit/fa5b1ae3e9e64138f26932aea56c3d6575ea81e8))
* **developer:** read recent errors from the app log ([fe5f1c0](https://github.com/orbit-collective/orbit/commit/fe5f1c0513c9903594dc00b938eedd1c01a95a09))
* **developer:** serve container logs to the portal ([c51dc59](https://github.com/orbit-collective/orbit/commit/c51dc59f1fccc0633cbc2765bd96e4d6a2f0a69c))
* **developer:** serve portal data from the settings tab ([effa8b9](https://github.com/orbit-collective/orbit/commit/effa8b9baaad9fcb531cb569c114bf661e44d68d))
* **developer:** show container uptime in the portal ([3345266](https://github.com/orbit-collective/orbit/commit/3345266e5cf3e4d3e4407502ad4c448649227b8e))
* **developer:** show recent errors in the portal ([e7bc658](https://github.com/orbit-collective/orbit/commit/e7bc65833c9f50a204dffd3fc72d7dd698da3b6d))
* **live:** announce Developer Portal changes over Reverb ([3e4f880](https://github.com/orbit-collective/orbit/commit/3e4f880c224deca6b796c98c7d081537b98b605b))
* **live:** refresh the Developer Portal live ([2070d32](https://github.com/orbit-collective/orbit/commit/2070d321d8a9e03d6c5349a729dd39f6659b5b9c))
* **permissions:** add developer.portal.view permission ([ea5ba20](https://github.com/orbit-collective/orbit/commit/ea5ba20d917d8d028202ad89b0eee0bd32a68b6f))
* **settings:** add developer portal settings tab ([75e38d1](https://github.com/orbit-collective/orbit/commit/75e38d12df159ba8774961d48f584ffcb4b82342))
* **ui:** add AnimatedNumber that counts up and glides ([ba87550](https://github.com/orbit-collective/orbit/commit/ba87550cbb2d9f63e4fde874675d4d6d888691b0))
* **ui:** add BarChartCard molecule ([2aa5ef2](https://github.com/orbit-collective/orbit/commit/2aa5ef2b6af66ce4f3af6ca2e76146a08bb58280))
* **ui:** add DayBreakdownCard molecule ([e5f8181](https://github.com/orbit-collective/orbit/commit/e5f81819d2f4be14de084b60f54d2a4e49e90936))
* **ui:** add PercentBarsCard molecule ([6e89bbb](https://github.com/orbit-collective/orbit/commit/6e89bbba51d5316b4b6d9b0ccde0c15341887610))
* **ui:** add Reveal and let Collapse unmount while closed ([6243efe](https://github.com/orbit-collective/orbit/commit/6243efe4e4d217c341a9a4a781b27f921d3cb553))
* **ui:** add shared motion tokens and a keyboard focus ring ([291dcfe](https://github.com/orbit-collective/orbit/commit/291dcfe22f4deb612bf33d07f911b3d666f6699f))
* **ui:** add TrendBadge atom ([e2d3cf7](https://github.com/orbit-collective/orbit/commit/e2d3cf7831e727c1cc05067d2ed66ad19ae7cbb9))
* **ui:** animate and make BarPlot keyboard friendly ([ffdc2fc](https://github.com/orbit-collective/orbit/commit/ffdc2fc5413a29934f3aef353362caa2b22288c7))
* **ui:** animate folding with a shared Collapse ([364b912](https://github.com/orbit-collective/orbit/commit/364b9126fb70fcc0c9fa6a58655fc27d2a997b53))
* **ui:** bring the day picker to life and make it keyboard friendly ([0198ba2](https://github.com/orbit-collective/orbit/commit/0198ba25120cb6e1ae1b96e9f2bc76aa23a3fa10))
* **ui:** let Badge tooltips open upwards and show on focus ([f22ce4e](https://github.com/orbit-collective/orbit/commit/f22ce4e9f412c7dbe70b4a1484c7363c8352f091))
* **ui:** let cards and panels collapse from their header ([d1b386a](https://github.com/orbit-collective/orbit/commit/d1b386a1bbd88135933dab82b7e528a42093840f))
* **ui:** scroll and snap bars instead of squeezing them ([3dcc169](https://github.com/orbit-collective/orbit/commit/3dcc169c65d5907d3745298d5854c67a5db3bf6a))
* **ui:** scroll and snap the day pills in a narrow card ([0d0ed0f](https://github.com/orbit-collective/orbit/commit/0d0ed0fc442c7f70c0c1e8852f92e4ca2c6512bc))
* **ui:** show issue statuses with WorkflowStatusBadge ([6f4814d](https://github.com/orbit-collective/orbit/commit/6f4814d3fffd02880adccd073dff4116d3c6c472))


### Bug Fixes

* **developer:** bring the bars back and even out the stat cards ([4ea71e4](https://github.com/orbit-collective/orbit/commit/4ea71e477a06082699fcdbbd0c1abba2fdb55993))
* **developer:** build page links from the current query string ([d04ceb6](https://github.com/orbit-collective/orbit/commit/d04ceb6c9418db6b062a03dc1166aaf507a62a96))
* **developer:** decode whole docker log frames before trimming ([313969e](https://github.com/orbit-collective/orbit/commit/313969e690d83e8e6c389069d2aff08f11f1ae4e))
* **developer:** keep both pagers in each other's links ([07ac78b](https://github.com/orbit-collective/orbit/commit/07ac78bba5ea3289dc89810f4340981c2c5812dd))
* **developer:** make the portal lists responsive ([6c4c90a](https://github.com/orbit-collective/orbit/commit/6c4c90a74b8752c3407fd2d26d6502985efb65f9))
* **developer:** make the projects list responsive ([b5e6ebf](https://github.com/orbit-collective/orbit/commit/b5e6ebf7a3a683153191b94804978c696e0d9628))
* **live:** keep the Developer Portal in step with every change it shows ([62693ed](https://github.com/orbit-collective/orbit/commit/62693ed436874cef13a0ba993b731d6ebd09a84a))
* **permissions:** retire cached access when the portal permission is rolled back ([52d42df](https://github.com/orbit-collective/orbit/commit/52d42dfa825e8d25b12745a5e8db6cc927177597))
* **ui:** build translucent colours from theme variables ([dd823a0](https://github.com/orbit-collective/orbit/commit/dd823a0799bdceffad5868d4b499a057651e8224))
* **ui:** flat-bottomed bars and a dot clear of the bar in BarPlot ([7c56cef](https://github.com/orbit-collective/orbit/commit/7c56cefa3dcc20c2cb9c33e324fa7706c06eddce))
* **ui:** follow the newest day until one is picked ([d167b19](https://github.com/orbit-collective/orbit/commit/d167b19730034e5d37074a616ef215f18ea7c48e))
* **ui:** keep hooks out of anonymous story render functions ([88fc4da](https://github.com/orbit-collective/orbit/commit/88fc4da4f0c555f903288375730962d800ff9526))
* **ui:** keep the day pills together on wide cards ([eee1535](https://github.com/orbit-collective/orbit/commit/eee15352f4e06bb693130d4f34b1d4fab6214e99))
* **ui:** repair chip colours, the marker animation and tiny bars ([f14b152](https://github.com/orbit-collective/orbit/commit/f14b152163f138f014b84e5ef15cedfe4b76c1bf))
* **ui:** stop the day picker from scrolling the page ([131823f](https://github.com/orbit-collective/orbit/commit/131823fffb64fd62803b2471af4bae2e82b48666))

## [0.12.0](https://github.com/orbit-collective/orbit/compare/v0.11.5...v0.12.0) (2026-11-04)


### Features

* **docker:** add reverb service ([c2c537e](https://github.com/orbit-collective/orbit/commit/c2c537e26851581025959cdf5e13bab2e0468c6b))
* **live:** add channel, reload queue and socket header ([2ed65df](https://github.com/orbit-collective/orbit/commit/2ed65dfa6d1708906b183294c50b7db6faf2747f))
* **live:** add Echo client for Reverb ([8f1378b](https://github.com/orbit-collective/orbit/commit/8f1378b8dba09a62f00719e905c22b6d7352bfed))
* **live:** add live events and the update buffer ([86f9156](https://github.com/orbit-collective/orbit/commit/86f91568c320344fca5cc5356e2d825173f2b71e))
* **live:** add LIVE_POLL_INTERVAL for the fallback ([b530d54](https://github.com/orbit-collective/orbit/commit/b530d54382baa9b675f767445686316277c2059c))
* **live:** add Reverb config and private channels ([2f6381d](https://github.com/orbit-collective/orbit/commit/2f6381d90b0aa867fa21f0a4c7a590363363ba3f))
* **live:** announce issue, comment, member and inbox changes ([86bcf13](https://github.com/orbit-collective/orbit/commit/86bcf1332e7da1cfa31ae2452a8e4c91ad09aac1))
* **live:** detect the socket state and poll as a fallback ([8c5dbe1](https://github.com/orbit-collective/orbit/commit/8c5dbe1283bd1f48317d5a6d1b9019a9a5ff9a2b))
* **live:** fall back to polling on every live page ([dc12231](https://github.com/orbit-collective/orbit/commit/dc1223159437e66862079e6565ee8ad3d397ae56))
* **live:** refresh project settings pages live ([45d4ae7](https://github.com/orbit-collective/orbit/commit/45d4ae74528f4225eeceab56cb339fac2b2e35f6))
* **live:** refresh project views and dashboard live ([7f3a805](https://github.com/orbit-collective/orbit/commit/7f3a805982804a840c3b4189dede42bedb24f04b))
* **live:** show issue changes, viewers and edit conflicts ([0e1195c](https://github.com/orbit-collective/orbit/commit/0e1195c93d66441239a6d0077c51b6674c50b9e1))
* **live:** update notifications live ([d861877](https://github.com/orbit-collective/orbit/commit/d861877c56e06cd8534c78e44a50cea787aee5ac))


### Bug Fixes

* **docker:** install pcntl and refresh all php services ([65a1997](https://github.com/orbit-collective/orbit/commit/65a1997f8bcab42734b2876447018bea657f5f7c))
* **live:** announce changes to the allowed child types ([4218184](https://github.com/orbit-collective/orbit/commit/42181849daa587b1208672151c4035933acff8ab))
* **live:** announce label edits, parents, workflow and role changes ([f1136c5](https://github.com/orbit-collective/orbit/commit/f1136c5d9ce26c7c813eb28cc38ff9c9fc7678ac))
* **live:** answer channel auth with 401 when the session expired ([86ad43e](https://github.com/orbit-collective/orbit/commit/86ad43ee4960827e8df9fb1f66d9edfda248c752))
* **live:** catch up after short reconnects and poll every mutable prop ([b5a4a6a](https://github.com/orbit-collective/orbit/commit/b5a4a6a690c50975e0230e62c31a933f4f6b03a7))
* **live:** keep settings changes, issue types and older notifications fresh ([d32256a](https://github.com/orbit-collective/orbit/commit/d32256ae1698f872cb7d8adf6604ff9a3afd265d))
* **live:** keep the poll deadline across connection flaps ([9b9cf20](https://github.com/orbit-collective/orbit/commit/9b9cf201b578f43e7502447f8cc4f80d6403fbe4))
* **live:** re-read a project view that missed changes when it opens ([6e60aa1](https://github.com/orbit-collective/orbit/commit/6e60aa1812137b89fd5031a9a60abc12790d6b95))
* **live:** refresh the notifications the popup shows without dropping them ([b76f8cb](https://github.com/orbit-collective/orbit/commit/b76f8cb14e82f131fdc6ade9d30cb81b56567dae))
* **live:** refresh the popup's older pages from the notification fallback too ([b80e9a2](https://github.com/orbit-collective/orbit/commit/b80e9a221604977f1d41d55035b13220f49a7c7f))
* **live:** treat an empty REVERB_ALLOWED_ORIGINS as unset ([298a461](https://github.com/orbit-collective/orbit/commit/298a46127ebe844601c3713bf27069e0e504916b))


### Performance Improvements

* **live:** load page props lazily for partial reloads ([8226a01](https://github.com/orbit-collective/orbit/commit/8226a019d301d9b842b97cf8958ecb5306b8213c))

## [0.11.5](https://github.com/orbit-collective/orbit/compare/v0.11.4...v0.11.5) (2026-11-03)


### Features

* **automation:** record the issue when a rule runs ([77c54d2](https://github.com/orbit-collective/orbit/commit/77c54d2ee4e8dc3370f60f71ea75fbbe631b0288))
* **comments:** rebuild CommentForm with keyboard send and a11y ([1d6221b](https://github.com/orbit-collective/orbit/commit/1d6221b613321d5db046f431c8e11353a554ab2f))
* **comments:** record the issue on comment activity entries ([21c29e7](https://github.com/orbit-collective/orbit/commit/21c29e7ac47bdb7738e02909c987f2ef1c44f13f))
* **issues:** record the issue on its activity log entries ([b88f229](https://github.com/orbit-collective/orbit/commit/b88f22919ba7e2875662969f730f699696938fae))
* **issues:** show comments and activity in tabs on the issue page ([99f114c](https://github.com/orbit-collective/orbit/commit/99f114cf546c8f4e18394c5ea5f7cc04f69627ec))
* **issues:** tie activity log entries to an issue ([ba7557f](https://github.com/orbit-collective/orbit/commit/ba7557f2134910348e90a272755552ce40c1f020))
* **ui:** add TabSelection molecule ([73083a1](https://github.com/orbit-collective/orbit/commit/73083a1d2da4a3ac7dd1df65a53f2fa2db42339e))
* **ui:** let Pagination request only the named props ([9912b6b](https://github.com/orbit-collective/orbit/commit/9912b6bdd5e0fd9b23f9a468fd754429e8a91ec8))
* **ui:** pass id, rows and aria attributes through TextArea ([74a9afd](https://github.com/orbit-collective/orbit/commit/74a9afdbc075ffd72d41e81e4701f8d86525c0cf))


### Bug Fixes

* **comments:** guard Enter against mention picking and pending search ([a08d63c](https://github.com/orbit-collective/orbit/commit/a08d63cd0e66c4264191161cf8852a608c903a8c))
* **issues:** load activity on demand and wire tabs to panels ([6f8e2fa](https://github.com/orbit-collective/orbit/commit/6f8e2fa2e0f690f4c1cdfdc4fea34173d96e8049))
* **issues:** reload the activity feed after a save drops it ([36dccfc](https://github.com/orbit-collective/orbit/commit/36dccfc05792a4310fa6f55645f3a88d082edbbf))
* **ui:** contain the sr-only label inside Pagination ([fc2321a](https://github.com/orbit-collective/orbit/commit/fc2321aab90ccb289f7d9c279602fadba0fd2bd6))


### Miscellaneous Chores

* release 0.11.5 ([ba598c8](https://github.com/orbit-collective/orbit/commit/ba598c846beba1e83ec21e49f1156f66fa2cd432))

## [0.11.4](https://github.com/orbit-collective/orbit/compare/v0.11.3...v0.11.4) (2026-11-02)


### Features

* **icons:** add new SVG icons for various emotions ([8148e87](https://github.com/orbit-collective/orbit/commit/8148e87372c0892b0c6cd310e46ed1dae417bbed))
* **issues:** change a listed issue type inline ([871f98f](https://github.com/orbit-collective/orbit/commit/871f98ffe84292e887101558318cf40f20bd7949))
* **issues:** edit a listed issue title inline ([c98b41f](https://github.com/orbit-collective/orbit/commit/c98b41fe43bbd8fefa60759c12a205bbd54c34ff))
* **issues:** edit issue properties inline in the list ([8bdc24f](https://github.com/orbit-collective/orbit/commit/8bdc24f3fd03156e2e8c0ead80c2152986cfd35d))
* **issues:** expose issue abilities on the project page ([6f4e6d2](https://github.com/orbit-collective/orbit/commit/6f4e6d2ca93dae35c01e13f23ffd98f966e75ce7))
* **issues:** set properties when quick-adding an issue ([f3a41b7](https://github.com/orbit-collective/orbit/commit/f3a41b784c034c7eba9a807f70176eeb44bd8c14))
* **Show:** add maxDisplay prop to IssueLabel component ([25f85c5](https://github.com/orbit-collective/orbit/commit/25f85c58fc9adcb72283212a73ff22b129b96cb1))
* **ui:** add maxDisplay to EditableLabelList ([34ecd0c](https://github.com/orbit-collective/orbit/commit/34ecd0cb936fd7477df1fc2c02bfd94b98c67970))


### Bug Fixes

* **issues:** hide role-restricted types from the type picker ([3e69ed0](https://github.com/orbit-collective/orbit/commit/3e69ed0e425efa901597032f1ce0a1d6718cb23c))
* **issues:** honor cleared labels and keep the quick-add draft ([e3711af](https://github.com/orbit-collective/orbit/commit/e3711af7b4be4c9e28612ab41a60dcd6e5f7e5b4))
* **issues:** lock quick-add editors while the issue is created ([83f79a5](https://github.com/orbit-collective/orbit/commit/83f79a5c773c2dd58447f9d94a59b348c44fdc42))
* **issues:** offer property editors only together with update ([1c13510](https://github.com/orbit-collective/orbit/commit/1c135102ea1063c8dff2425b3e3d7eb370ce52fa))
* **issues:** validate hierarchy when changing an issue type ([b395cec](https://github.com/orbit-collective/orbit/commit/b395cec7da97de62198810ae710062edae3b8864))
* **ui:** keep in-flight image uploads at their paste point ([e1d6315](https://github.com/orbit-collective/orbit/commit/e1d63153360291a75f24e957a6f75d9a05d9f9a1)), closes [#274](https://github.com/orbit-collective/orbit/issues/274)
* **ui:** keep text typed over a pasted-on selection ([f342afe](https://github.com/orbit-collective/orbit/commit/f342afe2b760f63ac23f2c4aba33c7b560e2f0fd))
* **ui:** let read-only list cells open the issue ([735319b](https://github.com/orbit-collective/orbit/commit/735319bf6075eaf7f1fb56111ed8542c5a8f1a02))
* **ui:** offer only valid types when changing issue type ([c71e6ba](https://github.com/orbit-collective/orbit/commit/c71e6ba6d2315a305e333aabf71f492f94e38875))
* **ui:** show keyboard focus on a listed issue title ([8f0c3d8](https://github.com/orbit-collective/orbit/commit/8f0c3d8dac31f4e1f61b40fb041f16d7ce9949f3))
* **ui:** show keyboard focus on titles and labels ([a0f6ed1](https://github.com/orbit-collective/orbit/commit/a0f6ed1c5cf66e584200c8c53c4b02b54989541b))
* **ui:** track the real edit and paste order for pending images ([d5a7736](https://github.com/orbit-collective/orbit/commit/d5a77360055ffad20a017e7fbdc2ecf6acd4568f))
* **ui:** use the accent color for focused fields ([a17bad4](https://github.com/orbit-collective/orbit/commit/a17bad4af6d194b789ffa5f7eccf4d98660965c8))


### Miscellaneous Chores

* release 0.11.4 ([92668f7](https://github.com/orbit-collective/orbit/commit/92668f7540e53e787f0f043d96f2f5a711a6ee05))

## [0.11.3](https://github.com/orbit-collective/orbit/compare/v0.11.2...v0.11.3) (2026-11-01)


### Features

* **ui:** add auto maxDisplay functionality to LabelList ([ddb8666](https://github.com/orbit-collective/orbit/commit/ddb8666b4cf544ab4d1c9a6d7d28539091664b10))
* **ui:** implement LabelList component for label display ([098af2a](https://github.com/orbit-collective/orbit/commit/098af2ab7959c9981867f14415069e35c9c768d7))
* **ui:** update LabelList usage in activity log ([9c3ca29](https://github.com/orbit-collective/orbit/commit/9c3ca299a16cd49565ee36e5bd22be98700a44c8))


### Bug Fixes

* **ui:** address label list review findings ([2ae6d58](https://github.com/orbit-collective/orbit/commit/2ae6d5896560a4c89005db34414884ce96f5d637))
* **ui:** measure rendered gap in auto LabelList ([2693049](https://github.com/orbit-collective/orbit/commit/26930499e42ddf02f8831864847a62adc8328dc6))


### Miscellaneous Chores

* release 0.11.3 ([0f4d8f9](https://github.com/orbit-collective/orbit/commit/0f4d8f923b33f362765fe895da908b4c3e176a2d))

## [0.11.2](https://github.com/orbit-collective/orbit/compare/v0.11.1...v0.11.2) (2026-10-31)


### Features

* **dashboard:** count issues at the top of their priority scale ([96c93a3](https://github.com/orbit-collective/orbit/commit/96c93a393c5c525c2d20dc0f2d0b9e97688349a4))
* **filters:** filter and save views by project priority ids ([d32e73d](https://github.com/orbit-collective/orbit/commit/d32e73d2a32d03a547a0d8d544bccbb1285a9aa7))
* **issues:** let an issue priority be cleared ([9ea4665](https://github.com/orbit-collective/orbit/commit/9ea46659d7c09188275f84bce38b709dda923c44))
* **permissions:** add priorities view, create, update and delete ([de5a971](https://github.com/orbit-collective/orbit/commit/de5a971a70f93305cb42ce00ead18102900845dc))
* **priorities:** add create, update and reorder endpoints ([e1ed81d](https://github.com/orbit-collective/orbit/commit/e1ed81df4ff2576b5d48b4f7e07db365173c37be))
* **priorities:** add per-project priorities with a seeded scale ([03bf91e](https://github.com/orbit-collective/orbit/commit/03bf91ed93b6651d6d08b059932ab8483295c4e0))
* **priorities:** delete a priority, moving its issues elsewhere ([5cf09fc](https://github.com/orbit-collective/orbit/commit/5cf09fc75c2a44aa6752bec324aa4592a6a26559))
* **priorities:** validate and follow project priorities in templates and imports ([63b3450](https://github.com/orbit-collective/orbit/commit/63b3450435a2382ac9c44971bed3b5955ebf4e56))
* **settings:** allow a custom hex as the accent color ([f09a3a5](https://github.com/orbit-collective/orbit/commit/f09a3a527d981d10c04f191d3c9ce90d36fc12d2))
* **settings:** create and edit project priorities ([81a1379](https://github.com/orbit-collective/orbit/commit/81a1379440fa84bf2de8cfc271459d9ddc7f435a))
* **settings:** pick project priorities in rules, templates and imports ([bff9dcb](https://github.com/orbit-collective/orbit/commit/bff9dcb132a2e2e18afc0960d14147cd92f4bab4))
* **settings:** pick the accent with the shared ColorPicker ([de34fa9](https://github.com/orbit-collective/orbit/commit/de34fa9d11e89e05f0861641f512996e303ba04a))
* **settings:** reorder and delete project priorities ([7afbdbb](https://github.com/orbit-collective/orbit/commit/7afbdbb7f455bfd6e0e371b59d15d093ce7d8f9e))
* **settings:** send the project priorities to the tabs that pick one ([0ae80c2](https://github.com/orbit-collective/orbit/commit/0ae80c26778d3483e1ea60529113e4ded7cca3ca))
* **settings:** turn the Priorities tab live ([384e996](https://github.com/orbit-collective/orbit/commit/384e9962c7ce79ddbb22e18994a7873a86c448ae))
* **ui:** add a shared ColorPicker ([2de271a](https://github.com/orbit-collective/orbit/commit/2de271adef7ed6d1f9be32653559c9a637f902b3))
* **ui:** add error handling for assistive tech in inline editor ([33614f3](https://github.com/orbit-collective/orbit/commit/33614f3e4dcbf66cc4589fe6c5be1666753c0245))
* **ui:** add saving and reordering states to priorities tab ([70f12dc](https://github.com/orbit-collective/orbit/commit/70f12dc3ec0372e53ad17d3749f4ebeff8b1b7d4))
* **ui:** add the building blocks of the inline settings rows ([65929df](https://github.com/orbit-collective/orbit/commit/65929dff8e737e1ac817c69916b8f5e7e9577d6e))
* **ui:** animate the ColorPicker ([aa253e9](https://github.com/orbit-collective/orbit/commit/aa253e99178c9d813d318d079b567949554b8753))
* **ui:** draw issue priorities from the project own scale ([7ba8106](https://github.com/orbit-collective/orbit/commit/7ba8106fac2bdf776b5cca337e3e2ceffa0795fd))
* **ui:** ease the appearance picker open ([59610a8](https://github.com/orbit-collective/orbit/commit/59610a85b9266baa02d142b953c46a62cfae6c92))


### Bug Fixes

* **issues:** apply the default priority before required checks ([ce69157](https://github.com/orbit-collective/orbit/commit/ce69157bf7213cb7d9e33674a88a60db4defdfa8))
* **priorities:** match priority names case-insensitively in PHP ([320d7a9](https://github.com/orbit-collective/orbit/commit/320d7a9c38a4c633c3a9f8ab05c804c18d3aebb6))
* **priorities:** re-read a priority before renaming it ([28df051](https://github.com/orbit-collective/orbit/commit/28df051a90d663bf6530890ab92e2e7d6afa8de0))
* **priorities:** serialize deletes and bump the cache on reorder ([cf09716](https://github.com/orbit-collective/orbit/commit/cf09716a77e374e74f94c696b3e40d2d205bf7ee))
* **settings:** keep list row actions reachable on touch ([730416c](https://github.com/orbit-collective/orbit/commit/730416ce2061161c6c15d43a425e6bfe8345f1e9))
* **settings:** keep the project picker without priority access ([b49b941](https://github.com/orbit-collective/orbit/commit/b49b941e12420111f1ba0a3819c86c5ac491ac7e))
* **ui:** fit the appearance picker on narrow screens ([7bd95fc](https://github.com/orbit-collective/orbit/commit/7bd95fcdd82458a494b2f0bc80f216f3d085fc2d))
* **ui:** forward button attributes from RowAction ([4bf6049](https://github.com/orbit-collective/orbit/commit/4bf6049b136776da117beb086e5fde73a0a4d82a))
* **ui:** keep Escape in a row picker from cancelling the edit ([b02cd26](https://github.com/orbit-collective/orbit/commit/b02cd26dc623baeeadc1dd9b08665f1f94ba7075))
* **ui:** stop long priority names overflowing cards ([8cb48a1](https://github.com/orbit-collective/orbit/commit/8cb48a1372ba9077efc7f9be43ec922cb99af847))


### Miscellaneous Chores

* release 0.11.2 ([4d809b9](https://github.com/orbit-collective/orbit/commit/4d809b93d6761d5eea2fdceb94ea4ac43fff9bb2))

## [0.11.1](https://github.com/orbit-collective/orbit/compare/v0.11.0...v0.11.1) (2026-10-17)


### Features

* **labels:** filter by label id and document the pivot ([4b149d6](https://github.com/orbit-collective/orbit/commit/4b149d6bdec0dc985654ad3ada54ba9eaafa4ed5))
* **labels:** store issue labels in an issue_label pivot ([51cfedd](https://github.com/orbit-collective/orbit/commit/51cfedd1b5b877e76db7f013165ada4ba8eca48a))


### Bug Fixes

* **labels:** rename and delete labels atomically ([025951e](https://github.com/orbit-collective/orbit/commit/025951ef1287fe225d09d919ca28170ac51e1efb))
* **labels:** restore label names in saved filters on rollback ([c4dfe0f](https://github.com/orbit-collective/orbit/commit/c4dfe0f64f489b800d62b15f64c61b5e1ea6c028))
* **labels:** retire cached issue lists after the commit ([8a0afb2](https://github.com/orbit-collective/orbit/commit/8a0afb2ca39652680648ab8e58256addbf26fd80))
* **ui:** show label names in saved filter summaries ([52bbdc9](https://github.com/orbit-collective/orbit/commit/52bbdc99fc70e746394e9525d3206e5db7b876fe))


### Performance Improvements

* **projects:** load calendar and dashboard data on demand ([d9ef0d4](https://github.com/orbit-collective/orbit/commit/d9ef0d46cbfbbd83cf520b51e0548ae750e18e1e))
* **ui:** request calendar data per visible range ([9bb5288](https://github.com/orbit-collective/orbit/commit/9bb528818941a08165d2e08426dff704ee6276aa))


### Miscellaneous Chores

* release 0.11.1 ([8cf6240](https://github.com/orbit-collective/orbit/commit/8cf624094a07f3f6ad2e326d7849e646629942d6))

## [0.11.0](https://github.com/orbit-collective/orbit/compare/v0.10.8...v0.11.0) (2026-10-15)


### Features

* **automation:** pick statuses and categories in rules ([1be4d2a](https://github.com/orbit-collective/orbit/commit/1be4d2aca6ad8a1bf72919391f6517af8fdd263a))
* **automation:** send issue types with statuses to the automation page ([31598ab](https://github.com/orbit-collective/orbit/commit/31598abd7d73583c008601a6a3c0d502a8350d91))
* **issues:** add an exact-status filter next to the category one ([b498575](https://github.com/orbit-collective/orbit/commit/b498575af1559ed8795ce439e1a24bdf3b960652))
* **issues:** filter by exact workflow status ([c6b5d39](https://github.com/orbit-collective/orbit/commit/c6b5d397a09c809b31dc2aaed8ec942c01de663c))


### Bug Fixes

* **automation:** expose the workflow status in GitHub rule context ([85cd625](https://github.com/orbit-collective/orbit/commit/85cd625dc713637cfecae932461a96f54fa7d318))
* **issues:** bump the issue cache version in the status migration ([ca555cb](https://github.com/orbit-collective/orbit/commit/ca555cb1965de174e0c50db2633eba3cf2a25125))
* **issues:** detect custom statuses by name and category, not count ([3ef80ac](https://github.com/orbit-collective/orbit/commit/3ef80acec68740c26278f86ab7b0e8fe7e60b046))
* **issues:** load the workflow status for dashboard and project counts ([74d36f1](https://github.com/orbit-collective/orbit/commit/74d36f148e79c8eaa122a82eaa90f2007472799c))
* **issues:** load type statuses and transitions for board issues ([aac90cc](https://github.com/orbit-collective/orbit/commit/aac90cc9c0b9e592733e5e87f478cdebf67fa2d3))
* **issues:** show keyboard focus on the status switch button ([f718456](https://github.com/orbit-collective/orbit/commit/f718456ebcce9ca320b2eddfecf70fb587e6c1c1))
* **ui:** remove the duplicate A-Z range in the activity log regex ([d3d769a](https://github.com/orbit-collective/orbit/commit/d3d769a77d1469dcb97e2726a21c85bf35a146df))


### Performance Improvements

* **projects:** count issues per status category on the server ([43924da](https://github.com/orbit-collective/orbit/commit/43924daa4d8d08338413998bb287463c5a43a1e4))

## [0.10.8](https://github.com/orbit-collective/orbit/compare/v0.10.7...v0.10.8) (2026-10-14)


### Features

* **notifications:** add clean-up schedule and prune command ([5ebd1de](https://github.com/orbit-collective/orbit/commit/5ebd1de460bc05859a6340c40bd9e84590c9b1e4))
* **notifications:** add clean-up schedule to the settings tab ([b9210b6](https://github.com/orbit-collective/orbit/commit/b9210b6af54eb2f534cc90097e91acdea4a6c541))
* **notifications:** add command palette actions ([1748f88](https://github.com/orbit-collective/orbit/commit/1748f8877b623c0a69bd49771dd6dd8148187e46))
* **notifications:** add paginated feed hook and unread count prop ([38cb77f](https://github.com/orbit-collective/orbit/commit/38cb77feea6d4786637eae8ec39fb3e3f98359b9))
* **notifications:** add selection and clear-read building blocks ([3f7f6b2](https://github.com/orbit-collective/orbit/commit/3f7f6b2373d4e21a89e5a2bc6f99bc5f28b341c4))
* **notifications:** expose clean-up settings and purge action ([77632c9](https://github.com/orbit-collective/orbit/commit/77632c94701264a86a6ac408827aaf9943bd23e3))
* **notifications:** infinite scroll, filters and bulk actions in popup ([2e4ff12](https://github.com/orbit-collective/orbit/commit/2e4ff12da389ea2da8810adba268eceddd2f83a4))
* **notifications:** page the inbox and add bulk actions ([57767bd](https://github.com/orbit-collective/orbit/commit/57767bdd6ef2225570c44067ab0086f4cd020ce9))


### Bug Fixes

* **notifications:** harden the popup feed against races ([5955258](https://github.com/orbit-collective/orbit/commit/59552582b452ff06441ffd0102eeb052480e04d7))
* **notifications:** import the Inertia visit options type from core ([1b4454d](https://github.com/orbit-collective/orbit/commit/1b4454dedb95b643d0f1283a200b7e09bcd24c6e))
* **notifications:** lock each schedule while cleaning up ([dc8e673](https://github.com/orbit-collective/orbit/commit/dc8e67310fb4841da020a95a5eb4f32bcaed7c4e))
* **notifications:** re-read schedules before cleaning up ([20252c0](https://github.com/orbit-collective/orbit/commit/20252c0f5c2625f82fa69ba58fbf6c512ea941c2))
* **notifications:** restart paging when the shared page has a gap ([43fafb4](https://github.com/orbit-collective/orbit/commit/43fafb47ca9e418e4e51c16b9f7371943412b9f4))
* **ui:** name the switches in the clean-up panel ([9f95ae7](https://github.com/orbit-collective/orbit/commit/9f95ae762c10fb8d931c27343eb1b812cf45cea1))


### Miscellaneous Chores

* release 0.10.8 ([053a2df](https://github.com/orbit-collective/orbit/commit/053a2df52dc60678708ee96aaa96808073ab4ad4))

## [0.10.7](https://github.com/orbit-collective/orbit/compare/v0.10.6...v0.10.7) (2026-10-13)


### Features

* **roles:** backfill system roles for existing members ([0e402fe](https://github.com/orbit-collective/orbit/commit/0e402fe61106e815d0209cd7ef62ffef19c30197))


### Bug Fixes

* **roles:** keep a member tier out of free-form role assignment ([f633495](https://github.com/orbit-collective/orbit/commit/f633495eb2aef19234a2003ce9c2ee0a85a77913))
* **roles:** make joining and ownership changes atomic ([f4a8148](https://github.com/orbit-collective/orbit/commit/f4a8148ad1a095ecbe844db99b1b809ba823a1d3))
* **roles:** never mistake a custom role for a system role ([114dd38](https://github.com/orbit-collective/orbit/commit/114dd38e11c2ca0cc18329ddec40f325016f26ec))
* **roles:** only allow creating custom roles ([a3c8f16](https://github.com/orbit-collective/orbit/commit/a3c8f1639e430190a7c50854379584808388317b))


### Miscellaneous Chores

* release 0.10.7 ([877d9d5](https://github.com/orbit-collective/orbit/commit/877d9d55e32cff940d3deec765f8dfbd6bdc7c12))

## [0.10.6](https://github.com/orbit-collective/orbit/compare/v0.10.5...v0.10.6) (2026-10-11)


### Features

* **cache:** add versioned cache keys for scope-wide invalidation ([abd45c0](https://github.com/orbit-collective/orbit/commit/abd45c02a22673ec02b3e29a81fd5266e9aac837))
* **cache:** bump the issues and users versions when issue data changes ([d73a58a](https://github.com/orbit-collective/orbit/commit/d73a58adf104816a6e2dbb15d076b3da63368ca8))
* **cache:** bump the membership version on every membership and role write ([5e9a716](https://github.com/orbit-collective/orbit/commit/5e9a71693374a3131d83cc38beea29a81b16db61))
* **cache:** let a cached value depend on several version scopes ([2fa7bb1](https://github.com/orbit-collective/orbit/commit/2fa7bb1d27f213ccc54c9152467377f7df37db5f))
* **docker:** add a Redis service and the phpredis extension ([f34dafb](https://github.com/orbit-collective/orbit/commit/f34dafb6824d0e14f20264f6b8ba897ee8a6089b))
* **docker:** run Storybook in its own container behind the storybook profile ([c61f660](https://github.com/orbit-collective/orbit/commit/c61f6607d3afe652611f376112bf03029551a05e))
* **sessions:** add a registry that lists and revokes sessions on non-database stores ([4c5155b](https://github.com/orbit-collective/orbit/commit/4c5155b02456d3c893b431ef16653eaa42e8ab13))
* **storybook:** add dark/light theme and accent color toolbar switches ([8a8f969](https://github.com/orbit-collective/orbit/commit/8a8f9697545dad789473f031d71150187f9ee2d0))
* **storybook:** add Molecule stories, ActivityLogItem to EditableLabelList ([655bb5c](https://github.com/orbit-collective/orbit/commit/655bb5c9561be49fc90ab506272064ff12800bdc))
* **storybook:** add Molecule stories, EditableMarkdown to MentionSuggestions ([76de48c](https://github.com/orbit-collective/orbit/commit/76de48c0a9f2c42ac3cea15f23258f0bb32a7458))
* **storybook:** add Molecule stories, ModalFooter to ProductivityTrendCard ([d0ec491](https://github.com/orbit-collective/orbit/commit/d0ec49167bdb28ebcfec55b2028b3a42ffecb2e1))
* **storybook:** add Molecule stories, ProjectCard to VisualCardHeader ([cc846a4](https://github.com/orbit-collective/orbit/commit/cc846a4b9eba2c00654f16f4d3c28259653a1ae1))
* **storybook:** add Organism stories, ActivityLogs to IssueBoard ([307bce5](https://github.com/orbit-collective/orbit/commit/307bce5a4f38f6ffbd815fdc060a7a0def6f8912))
* **storybook:** add Organism stories, IssueChildrenPanel to OnboardingGate ([7297b29](https://github.com/orbit-collective/orbit/commit/7297b29f3e4f1c31f6a9020488adc69ca75a273b))
* **storybook:** add Organism stories, PageHeader to the settings content tabs ([9b24e49](https://github.com/orbit-collective/orbit/commit/9b24e493fbb422d450b4701407bb50a96227974a))
* **storybook:** add shared typed story fixtures ([5718607](https://github.com/orbit-collective/orbit/commit/571860710a0eda6d16aa508d94c0ee0da3dd15bc))
* **storybook:** add stories for the first half of the Atoms ([c6e244f](https://github.com/orbit-collective/orbit/commit/c6e244f388ca3ebaa658fb1b497e12e453074316))
* **storybook:** add stories for the remaining Atoms ([25c6607](https://github.com/orbit-collective/orbit/commit/25c66077ed6f0f39805d9ee7b37fd95e805c6eac))
* **storybook:** add the Storybook config with a dedicated Vite setup ([79da5b3](https://github.com/orbit-collective/orbit/commit/79da5b3c3738ea95ae331d502ee32dce4616a59b))
* **storybook:** mock Inertia, axios, fetch and route() so stories run without a backend ([89ee2fe](https://github.com/orbit-collective/orbit/commit/89ee2feb67e8230c694d2aa907a89dc16a12b612))


### Bug Fixes

* **cache:** cache model attributes instead of Eloquent objects ([0a358a0](https://github.com/orbit-collective/orbit/commit/0a358a03c682e4069a672c67941b47b3628f110d))
* **commands:** make the people search tests deterministic ([deaaf71](https://github.com/orbit-collective/orbit/commit/deaaf71c7d803c33de36ba32456e31c26273c474))
* **sessions:** keep the Security page working with Redis sessions ([4afc214](https://github.com/orbit-collective/orbit/commit/4afc21459239a5ffe806fe0f1127aacb8117e7e1))
* **storybook:** remove an unused import from the account settings stories ([e996890](https://github.com/orbit-collective/orbit/commit/e9968902ce8b104c3e45422edd84a8e553a97aad))


### Performance Improvements

* **auth:** cache a user's role and permissions per project ([feb2c6f](https://github.com/orbit-collective/orbit/commit/feb2c6f7c0e2e6b0c4dfebbf9b6a3789c406f0f3))
* **auth:** read project membership through the cached lookup in policies ([b354065](https://github.com/orbit-collective/orbit/commit/b35406577fe824afe1acc94a1917d3794b8a962a))
* **ci:** run the Pest suite in parallel ([1482645](https://github.com/orbit-collective/orbit/commit/1482645d3fee40b3ed3911874203dffbed5d58d7))
* **ci:** run Vitest on vmThreads and use every CI core ([0dc044e](https://github.com/orbit-collective/orbit/commit/0dc044e23db8402d6e0a51a5579b15b748c4e266))
* **issues:** cache the dashboard, project and calendar issue lists in Redis ([ebb48f8](https://github.com/orbit-collective/orbit/commit/ebb48f85a44f2c67180c281757377422a30fb19d))
* **notifications:** cache each user's notification list in Redis ([aee1666](https://github.com/orbit-collective/orbit/commit/aee1666d8c11aadb0357eee0a413edb66421a8f4))
* **notifications:** load at most the newest 100 notifications per user ([39f79b3](https://github.com/orbit-collective/orbit/commit/39f79b3d1faeaedeb46868d11a93ce84cb8bbd73))
* **projects:** cache each user's project list and has-projects flag ([2669cb0](https://github.com/orbit-collective/orbit/commit/2669cb05775a6dc6facda03e24a6d08fb1714735))
* **tests:** seed permissions once per test database ([f7e4e41](https://github.com/orbit-collective/orbit/commit/f7e4e41fc06330e761365fd08132efcc871bcdcc))


### Miscellaneous Chores

* release 0.10.6 ([4834a6f](https://github.com/orbit-collective/orbit/commit/4834a6f86de0d5cc27d82f33e680d267001cdcd1))

## [0.10.5](https://github.com/orbit-collective/orbit/compare/v0.10.4...v0.10.5) (2026-10-11)


### Features

* **commands:** add command palette search endpoint ([e13337f](https://github.com/orbit-collective/orbit/commit/e13337f3e00c9d0e1f337f04c1f041670154cd76)), closes [#307](https://github.com/orbit-collective/orbit/issues/307)
* **commands:** add command registry and palette ([a4fdf66](https://github.com/orbit-collective/orbit/commit/a4fdf66b303573486ff8d498bb05b174959ca3aa)), closes [#306](https://github.com/orbit-collective/orbit/issues/306)
* **commands:** add command types and fuzzy search ([6df5156](https://github.com/orbit-collective/orbit/commit/6df5156c685bf7833cf2df0d0327c3dc660afd1b)), closes [#306](https://github.com/orbit-collective/orbit/issues/306)
* **commands:** add contextual issue commands ([d8125eb](https://github.com/orbit-collective/orbit/commit/d8125eb232a9a720e7d79fe9867d2cd04faaf95b)), closes [#308](https://github.com/orbit-collective/orbit/issues/308)
* **commands:** add g-sequence navigation shortcuts ([f494eed](https://github.com/orbit-collective/orbit/commit/f494eed8adc9ec55f09546f61757b831a170edc0)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **commands:** add issue and project search queries ([1931285](https://github.com/orbit-collective/orbit/commit/19312852e5a4982b541e0b17dae7b41afb7922fc)), closes [#307](https://github.com/orbit-collective/orbit/issues/307)
* **commands:** add palette search hook and helpers ([7bb5d77](https://github.com/orbit-collective/orbit/commit/7bb5d77e5c05b66e955dd96b473c2eb12a58b930)), closes [#307](https://github.com/orbit-collective/orbit/issues/307)
* **commands:** add people search to the palette client ([3f6cdff](https://github.com/orbit-collective/orbit/commit/3f6cdffb24b764b59f1de9b50d3952e1e94369db)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **commands:** add project commands and header search ([99ea6a6](https://github.com/orbit-collective/orbit/commit/99ea6a6c48f702a8bff1c55fde244b341179df77)), closes [#306](https://github.com/orbit-collective/orbit/issues/306)
* **commands:** search issues and projects in the palette ([166f8e8](https://github.com/orbit-collective/orbit/commit/166f8e8b895de427b1e21abc79be3e0a8d8fa94b)), closes [#307](https://github.com/orbit-collective/orbit/issues/307)
* **commands:** search people in the palette endpoint ([f2a787f](https://github.com/orbit-collective/orbit/commit/f2a787f958a91a1ab796d06bb4bb001739614daf)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **commands:** support multi-select and contextual steps ([0b4b7fa](https://github.com/orbit-collective/orbit/commit/0b4b7fad12272ff4084faffe7ca009c245a6d25b)), closes [#308](https://github.com/orbit-collective/orbit/issues/308)
* **filter-bar:** add onPanelOpenChange prop to manage filter panel state ([092aaaa](https://github.com/orbit-collective/orbit/commit/092aaaae97e0a264ee1d0a20d4c0518bf4aca299))
* **issues:** add reachable workflow status helper ([ce064ca](https://github.com/orbit-collective/orbit/commit/ce064ca02816077e43ec50955c4956728ca2c73f)), closes [#308](https://github.com/orbit-collective/orbit/issues/308)
* **issues:** animate bulk action bar in and out ([ad0a460](https://github.com/orbit-collective/orbit/commit/ad0a4603fb119f9ba2b567335f5ca2a0b3914632))
* **issues:** expose what the user may change on an issue ([d23a699](https://github.com/orbit-collective/orbit/commit/d23a6990b5f23c57bbea0400cb7bda259b14efae)), closes [#308](https://github.com/orbit-collective/orbit/issues/308)
* **issues:** redesign bulk action bar as a floating island ([09290c5](https://github.com/orbit-collective/orbit/commit/09290c544eb9fcf8754833ee24070baff317199e))
* **shortcuts:** add mod key, scopes and array keys ([0eefb98](https://github.com/orbit-collective/orbit/commit/0eefb986d51bd3b47dfe3970466a003790a35b39)), closes [#305](https://github.com/orbit-collective/orbit/issues/305)
* **shortcuts:** group the shortcut help by scope ([14570fe](https://github.com/orbit-collective/orbit/commit/14570fec9488dd22820c90d9d121f63ac8ec45b8)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **shortcuts:** support key sequences ([45420a8](https://github.com/orbit-collective/orbit/commit/45420a8e2e29dc061b3c72768eb63e2ecac8faf8)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **time:** add formatWeekdayDate function and tests ([8f20eac](https://github.com/orbit-collective/orbit/commit/8f20eac1184a829c0fcd0d213f3b52240998ac66))
* **ui:** add command palette input, group and item ([807e156](https://github.com/orbit-collective/orbit/commit/807e156b26fb7cb6cca4ca0b5f262734a8ce2f47)), closes [#306](https://github.com/orbit-collective/orbit/issues/306)
* **ui:** add danger button variant and vertical divider ([fc1ed55](https://github.com/orbit-collective/orbit/commit/fc1ed55567d16a7d2c492e0dca9a2d677e4258b9))
* **ui:** add iconColors prop to PageHeader component ([5024c58](https://github.com/orbit-collective/orbit/commit/5024c588c1c452748ff1411c435f2738a638e60c))
* **ui:** add the command palette button to every page header ([0485368](https://github.com/orbit-collective/orbit/commit/048536856d595a9b6c09b7136564feaa7e5e2ed0))
* **ui:** enhance ListRow with date formatting and icons ([b1ac7f9](https://github.com/orbit-collective/orbit/commit/b1ac7f9c1a34015142e0b495138d47a7b3531a84))
* **ui:** polish the command palette for motion, mobile and a11y ([d0ee036](https://github.com/orbit-collective/orbit/commit/d0ee036bb2815e4142feb8c76db0bd2074f3f51b)), closes [#309](https://github.com/orbit-collective/orbit/issues/309)
* **ui:** show issue number and type color in palette rows ([6de7fd0](https://github.com/orbit-collective/orbit/commit/6de7fd0e10f6af89f6da6dbcfa22062d19377f7a)), closes [#307](https://github.com/orbit-collective/orbit/issues/307)


### Bug Fixes

* **commands:** open the notifications popup from the palette ([1840ea3](https://github.com/orbit-collective/orbit/commit/1840ea3387badcecfcb92a8b2df04fed64c4c31a))
* **ui:** drop stale Cmd+F hint from filter bar ([11ec6b2](https://github.com/orbit-collective/orbit/commit/11ec6b2b43ff40be9f7918757ee1c6ab24f41317)), closes [#305](https://github.com/orbit-collective/orbit/issues/305)
* **ui:** make NavItem icon optional and handle absence ([4376baa](https://github.com/orbit-collective/orbit/commit/4376baad2a72a7ea97a812967d7a49cd02de9e6b))
* **ui:** make the command palette easier to use on touch ([61fff85](https://github.com/orbit-collective/orbit/commit/61fff859a743ecd38f7493c4a4f7f9a02d282bc4))
* **ui:** show only the search icon in the header button ([8a0d6af](https://github.com/orbit-collective/orbit/commit/8a0d6af6f4da4742491d2abb9960ea398fd162b8))
* **ui:** use accent color for issue row checkbox ([e08dbc0](https://github.com/orbit-collective/orbit/commit/e08dbc0535a99a46a1986f9729b627e544f14f10))


### Miscellaneous Chores

* release 0.10.5 ([59eb94d](https://github.com/orbit-collective/orbit/commit/59eb94d505640ad35a075b9211b763a671b84cf8))

## [0.10.4](https://github.com/orbit-collective/orbit/compare/v0.10.3...v0.10.4) (2026-10-11)


### Features

* **activity-logs:** add paginated activity log queries ([2231214](https://github.com/orbit-collective/orbit/commit/2231214e800747235d8318df8941b653c622fd99))
* **activity-logs:** expose paginated logs from the service ([be4f1c1](https://github.com/orbit-collective/orbit/commit/be4f1c1d4aade5da316609524bae7e7308fea4a6))
* **activity-logs:** paginate the dashboard activity panel ([1769b43](https://github.com/orbit-collective/orbit/commit/1769b43eba528bc89dd5b1de852abe228ab3e624))
* **activity-logs:** paginate the project activity view ([3248677](https://github.com/orbit-collective/orbit/commit/32486776bc6ffd5f088940316243053c3b248a41))
* **ui:** let Pagination use custom params and keep state ([0cb9c27](https://github.com/orbit-collective/orbit/commit/0cb9c2709743253d0cabe6af948f638fe0faac3b))


### Bug Fixes

* **hooks:** check pushed commits and fall back to the vite container ([fc7e0b8](https://github.com/orbit-collective/orbit/commit/fc7e0b8dded881d0a76b6e180d246767090bec29))
* **hooks:** check the pushed tree with its own oxfmt settings ([4151193](https://github.com/orbit-collective/orbit/commit/41511931976a0c8d3b0d3499b23c5b5326c1175a))
* **ui:** update default banner image source ([bc8a972](https://github.com/orbit-collective/orbit/commit/bc8a972993a1ad7ec84a5d5883d77da9a489b614))


### Miscellaneous Chores

* release 0.10.4 ([301e089](https://github.com/orbit-collective/orbit/commit/301e0893776b8933614160013670e911335bac7b))

## [0.10.3](https://github.com/orbit-collective/orbit/compare/v0.10.2...v0.10.3) (2026-10-10)


### Features

* **ui:** add anchored tour popover component ([694cb6d](https://github.com/orbit-collective/orbit/commit/694cb6dffa6ed0d053848517d51d165b6c7877a4))
* **ui:** add hook to track tour target element ([b8095e3](https://github.com/orbit-collective/orbit/commit/b8095e3d4c10b9faab297a6928452c5e2ff86bed))
* **ui:** add interactive create-project chapter to tour ([9a8f36f](https://github.com/orbit-collective/orbit/commit/9a8f36ffaee2599635cf0e3cae225f568abedbf6))
* **ui:** add product tour overlay ([f418171](https://github.com/orbit-collective/orbit/commit/f418171fed253283b6054d6f38a2abba46a34163))
* **ui:** add product tour step definitions ([3e93e9a](https://github.com/orbit-collective/orbit/commit/3e93e9ab7d4abf658ae705aa1866880f4c64afaa))
* **ui:** add shared Dropdown component with variants ([3cf367c](https://github.com/orbit-collective/orbit/commit/3cf367cf474c51b2a269ab56de8e9b9808bc77b2))
* **ui:** add tour anchors to the new project form ([a6eacb2](https://github.com/orbit-collective/orbit/commit/a6eacb21d0c7ccbeef09a30f15e693c8ed13d018))
* **ui:** add tour popover positioning helpers ([83da875](https://github.com/orbit-collective/orbit/commit/83da8753a0e01707c1952d4a0e88642e01172bf5))
* **ui:** mark tour anchors with data-tour attributes ([c50373e](https://github.com/orbit-collective/orbit/commit/c50373e6e98694ba232cae8bb5da8b48a444dad3))
* **ui:** open mobile sidebar on sidebar tour steps ([cb99e32](https://github.com/orbit-collective/orbit/commit/cb99e32be8aa677d2c758b2edf818bf64c77b483))
* **ui:** replace onboarding modal with product tour ([6e4c4aa](https://github.com/orbit-collective/orbit/commit/6e4c4aab020eb88475bc5fb8375399a21d69932b))
* **ui:** show action hints in the tour popover ([b91e54e](https://github.com/orbit-collective/orbit/commit/b91e54ec04f94b8258f3002a112fbd60c4dcce7b))


### Bug Fixes

* **deps:** align all tiptap packages to 3.31.4 ([65347d5](https://github.com/orbit-collective/orbit/commit/65347d53b46d806f20add4e7dd42d3af402f2afd))
* **github:** report relay timeouts instead of "unreachable" ([cbb88ac](https://github.com/orbit-collective/orbit/commit/cbb88ac27d97df8c9d18caa70e6623585e3f4331))
* **github:** tighten relay timeout docs and test each marker ([6995e7a](https://github.com/orbit-collective/orbit/commit/6995e7a6717e3e0f75de43dc54c187de5ddf23ed))
* **issues:** fix quick-add row title field and type picker ([64e07bb](https://github.com/orbit-collective/orbit/commit/64e07bbf7b96779b5b2e1b47e99084c39d55e304))
* **ui:** address dropdown review feedback ([d03f6df](https://github.com/orbit-collective/orbit/commit/d03f6dfa5269c6b7439560f992a50dec8fa0b0bd))
* **ui:** fall back to vertical placement for tour popover ([36488fa](https://github.com/orbit-collective/orbit/commit/36488fa4a351499182cdc3cbe3dfd6a9a759ebba))
* **ui:** harden interactive tour steps from review ([ba8c341](https://github.com/orbit-collective/orbit/commit/ba8c3411cf5d9450c416e3f655da800fff88245a))
* **ui:** keep dropdown panels on screen and atoms below molecules ([82db7c3](https://github.com/orbit-collective/orbit/commit/82db7c35fba6bc6e684578ac2709f8ee3154f629))
* **ui:** recover when a tour target vanishes mid-step ([dd47f1b](https://github.com/orbit-collective/orbit/commit/dd47f1b158c3b6a80926d4757f06e3c2030fdbcb))
* **ui:** remove focus flash on dropdown options ([f8c6236](https://github.com/orbit-collective/orbit/commit/f8c62364ca9930d315a22c48bccc9e53f0307c5b))
* **ui:** suspend global shortcuts during product tour ([0764f43](https://github.com/orbit-collective/orbit/commit/0764f4383cff522c00a8647bebb7a3f3e7cf5cf3))


### Miscellaneous Chores

* release 0.10.3 ([b0f58d0](https://github.com/orbit-collective/orbit/commit/b0f58d0ba30df94eb6bb767c4376364682e5b1cf))

## [0.10.2](https://github.com/orbit-collective/orbit/compare/v0.10.1...v0.10.2) (2026-10-06)


### Features

* **backup:** add backup service for SQLite database ([931575a](https://github.com/orbit-collective/orbit/commit/931575ab5ea97e75123e77aab10fdcdeccc981e0))
* **issues:** add @ and # mentions to the description ([f011362](https://github.com/orbit-collective/orbit/commit/f011362a00e55c1d6743c1b1dc31e34b776b6831))
* **issues:** notify members mentioned in a description ([099747c](https://github.com/orbit-collective/orbit/commit/099747c35900539dd734c971cb91ccc7b8761dc3))
* **issues:** number issues per project ([20daed8](https://github.com/orbit-collective/orbit/commit/20daed87543f5b619fd87d700e63620ccc61d479))
* **issues:** show per-project issue numbers in the UI ([30ad957](https://github.com/orbit-collective/orbit/commit/30ad95761e063dfbc93aa1e651d75b19114ac74c))


### Bug Fixes

* **backup:** clean up test containers when interrupted ([2c8fce5](https://github.com/orbit-collective/orbit/commit/2c8fce5ee2f425ffd1d66d80a32c828fa82417eb))
* **backup:** harden the backup service ([be2ef35](https://github.com/orbit-collective/orbit/commit/be2ef35c8d2d7bcb182e9b4286f8ede5d617c995))
* **backup:** run as the database owner and make tests safe ([1b487bb](https://github.com/orbit-collective/orbit/commit/1b487bb4c59a209efda06c2e4530b940c1aacc24))
* **deps:** declare @tiptap/extensions as a dependency ([aaed2d4](https://github.com/orbit-collective/orbit/commit/aaed2d4eae988caae4b8cb5fad37e47e0f87706a))
* **issues:** allocate issue numbers atomically ([109ec0e](https://github.com/orbit-collective/orbit/commit/109ec0eaa74b291c67b7e439075fd01c2251e671))
* **issues:** pick the mention node type explicitly ([fc10a9a](https://github.com/orbit-collective/orbit/commit/fc10a9a3c869e4f029a67c4c2bd6ec4d3827df2e))
* **issues:** show the project issue number in messages ([60ec3b5](https://github.com/orbit-collective/orbit/commit/60ec3b502e9ab594e6f3123374e763970f9bb2f1))


### Miscellaneous Chores

* release 0.10.2 ([d3fb44b](https://github.com/orbit-collective/orbit/commit/d3fb44b2f4056410269b984f69270c66ce4374f3))

## [0.10.1](https://github.com/orbit-collective/orbit/compare/v0.10.0...v0.10.1) (2026-10-04)


### Features

* **avatar:** implement face matching and rasterization ([b3715c6](https://github.com/orbit-collective/orbit/commit/b3715c6b2e034cea3d4e07c7dbe04575c3e84ef3))
* **settings:** add avatar library to profile tab ([2741004](https://github.com/orbit-collective/orbit/commit/27410048d8f88502637c2d3e90071ee1c82796f2))


### Bug Fixes

* **settings:** close avatar upload race and face matching gap ([ca2cb8a](https://github.com/orbit-collective/orbit/commit/ca2cb8a60c425fabdcf2b7e7e76fa7c2ddaa6e29))
* **settings:** harden avatar library saving and matching ([0e981ce](https://github.com/orbit-collective/orbit/commit/0e981cefecebab4f8d6349ffac1da784cb02dbb9))
* **settings:** make avatar library keyboard accessible ([a7cfe5d](https://github.com/orbit-collective/orbit/commit/a7cfe5d713320e3319de51c0ddcf6bd70dd43cdd))


### Miscellaneous Chores

* release 0.10.1 ([0d09a41](https://github.com/orbit-collective/orbit/commit/0d09a41e4db1eba1b6b08dc0d82a203a5f57bd8b))

## [0.10.0](https://github.com/orbit-collective/orbit/compare/v0.9.6...v0.10.0) (2026-10-04)


### Features

* **accessibility:** add labels to issue development form inputs ([81ce934](https://github.com/orbit-collective/orbit/commit/81ce934652b5a70491f6181f03c2a32b5f47d1b9))
* **accessibility:** add role and aria-label props to dropdown components ([dfaffa5](https://github.com/orbit-collective/orbit/commit/dfaffa5c38a2636fb07b31729334a2eb2c147c3e))
* **board:** add workflow status badge to BoardCard ([81e8daf](https://github.com/orbit-collective/orbit/commit/81e8daf40c377ea27d4179bbb63a026650899fd5))
* **comments:** add #issue mentions and mention empty states ([11bb059](https://github.com/orbit-collective/orbit/commit/11bb05980dc1db74da7d7aa61c5e21f568b197c8))
* **comments:** preview mentioned issues and open menu upward ([6f3ec12](https://github.com/orbit-collective/orbit/commit/6f3ec12e62bd5c5e65a808da78d6d4c9007d0bd5))
* **dropdown:** enhance keyboard navigation and accessibility ([3f4ce5d](https://github.com/orbit-collective/orbit/commit/3f4ce5d30e1d2c4c52540f9ea7a7b0850db48408))
* **github:** add title prop to NavItem and enhance accessibility ([7f23509](https://github.com/orbit-collective/orbit/commit/7f23509c32493f43041b723e58ef3ca9621604d4))
* **issue-development-panel:** replace select with InlineSelectDropdown for repository selection ([d7c14d8](https://github.com/orbit-collective/orbit/commit/d7c14d8ddf0ed3938a9d0819d655c1b0c1124cf1))
* **issues:** add issue preview endpoint for mentions ([34adca1](https://github.com/orbit-collective/orbit/commit/34adca187bf99e5b1ecdcd43b995c02823a2c7c7))
* **pagination:** enhance accessibility and keyboard navigation ([6c3a56e](https://github.com/orbit-collective/orbit/commit/6c3a56e111e236be4816186427378339de020d0c))
* **selection-dropdown:** add kind prop for option types ([f9fa5aa](https://github.com/orbit-collective/orbit/commit/f9fa5aaed6453f9caf42a6f352aa6deda0f5f8b5))


### Bug Fixes

* **comments:** harden issue mention token and preview cache ([e519fcb](https://github.com/orbit-collective/orbit/commit/e519fcb9de7a21aa0cfa84ad0ad6930932c910f0))
* **issues:** cast id to text for issue prefix search ([2c28165](https://github.com/orbit-collective/orbit/commit/2c2816544b70c2ec8117a0e454eb6fd29adc81e7))
* **issues:** use CHAR cast on MariaDB for issue search ([7346e93](https://github.com/orbit-collective/orbit/commit/7346e939b5caa1418b9abdf6fc125ae14d513d90))
* **ui:** let Tab move past open select dropdowns ([72a03ad](https://github.com/orbit-collective/orbit/commit/72a03ad8766f8bfe2bdc512a28fc5e736d2bd024))
* **ui:** size issue preview card from its real height ([3c918b4](https://github.com/orbit-collective/orbit/commit/3c918b43438224db6774339f0928fad8418c4efd))

## [0.9.6](https://github.com/orbit-collective/orbit/compare/v0.9.5...v0.9.6) (2026-10-01)


### Features

* **github:** add refresh button for connected repositories ([4a1966a](https://github.com/orbit-collective/orbit/commit/4a1966a81b4de31c6fc826dcbc52fadeea8d74e8))


### Bug Fixes

* **github:** clear install tab opener right after opening it ([d0b80f1](https://github.com/orbit-collective/orbit/commit/d0b80f16ce1520a316b46eceae4dcee06dcafb28))
* **github:** disable refresh while syncing and keep open picker loaded ([be66779](https://github.com/orbit-collective/orbit/commit/be66779aa1b24af83992a6d536aeac49e280ee84))
* **github:** drop noopener from install tab so window.open returns a handle ([f53cf7a](https://github.com/orbit-collective/orbit/commit/f53cf7a231851f701bde80659f295f4b8f25e50e))
* **github:** ignore stale picker responses after a repositories refresh ([046a0c9](https://github.com/orbit-collective/orbit/commit/046a0c9548ab07f0ff99fa3fd5b68fe20bc17bd4))


### Miscellaneous Chores

* release 0.9.6 ([faf6275](https://github.com/orbit-collective/orbit/commit/faf6275d71b2ef20b3014445bdf870debf034168))

## [0.9.5](https://github.com/orbit-collective/orbit/compare/v0.9.4...v0.9.5) (2026-10-01)


### Features

* **auth:** add GitHub OAuth configuration to docker-compose ([382d4a0](https://github.com/orbit-collective/orbit/commit/382d4a0274735bc6720eabc292c397decfcd5292))
* **auth:** add Socialite and GitHub OAuth App config ([31141e7](https://github.com/orbit-collective/orbit/commit/31141e74ec4d02ddd2bb78c08eaefd7577264e93))
* **auth:** enable GitHub sign-in button, add link/unlink settings UI ([ec16737](https://github.com/orbit-collective/orbit/commit/ec16737f79fcd0e0d8ee2f19970321f221354083))
* **auth:** let a GitHub-only account set an initial password ([5a8a6eb](https://github.com/orbit-collective/orbit/commit/5a8a6eb179f2cd1a4ea12147363e824ddffe2dce))
* **auth:** log in with GitHub, link/unlink from an existing account ([51ae742](https://github.com/orbit-collective/orbit/commit/51ae742960def2dc4bf10c5457845e666ec51135))
* **auth:** route GitHub sign-in through orbit-api's centralized broker ([b166dba](https://github.com/orbit-collective/orbit/commit/b166dba60ae902c2ba485462237e996cdcb8eed6))
* **github:** require a linked GitHub account to create branches/PRs ([4efe6d1](https://github.com/orbit-collective/orbit/commit/4efe6d1b0082b5d7649b15b728e6b8d1d494b9f4))


### Bug Fixes

* **attachments:** make attachment creation atomic ([e4d2b90](https://github.com/orbit-collective/orbit/commit/e4d2b90983450b7d16011a2841c717a5d3ba10e8))
* **attachments:** serve image attachments through an authorized route ([06586ef](https://github.com/orbit-collective/orbit/commit/06586efccad4fc09e1aac837b4dab111d34be52d))
* **auth:** bind the GitHub callback to the session that started it ([c6554d7](https://github.com/orbit-collective/orbit/commit/c6554d7efb9e46e4cfd8191470cd3d1e33a8683c))
* **auth:** make the GitHub OAuth migration rollback safe ([d13fb30](https://github.com/orbit-collective/orbit/commit/d13fb309824abf37e74184379d245da9d0b80551))
* **auth:** reject an email match that would replace an existing GitHub link ([28171e8](https://github.com/orbit-collective/orbit/commit/28171e866760e2941879c770ec5b81574cc48e3d))


### Miscellaneous Chores

* release 0.9.5 ([c4035b9](https://github.com/orbit-collective/orbit/commit/c4035b9bdf97ff85ba5527fd2005cff18a51e716))

## [0.9.4](https://github.com/orbit-collective/orbit/compare/v0.9.3...v0.9.4) (2026-09-26)


### Features

* **automation:** add action handlers wrapping existing services ([bb32f1f](https://github.com/orbit-collective/orbit/commit/bb32f1fadc4ccef5d1ac0b1a84fff246dbd2c66c))
* **automation:** add automation permissions and policy checks ([42cd3bf](https://github.com/orbit-collective/orbit/commit/42cd3bfb66651b07456222ebbfc0a1c012031958))
* **automation:** add automation settings tab UI ([7e56bef](https://github.com/orbit-collective/orbit/commit/7e56befeff832f56a0a3f44a1fd6f84b13758796))
* **automation:** add flat AND condition evaluator ([39a6b3c](https://github.com/orbit-collective/orbit/commit/39a6b3cba54928bf35f9a7c8e75369823fea3f17))
* **automation:** add rule repository and dispatcher ([662e9ea](https://github.com/orbit-collective/orbit/commit/662e9ea2e6a6fecc8f95b40e1470af2be752fd7a))
* **automation:** add rule/action/execution models and enums ([00d4528](https://github.com/orbit-collective/orbit/commit/00d452830d601d146bcdedcd37794f94f900c648))
* **automation:** add settings CRUD controller and routes ([8190976](https://github.com/orbit-collective/orbit/commit/8190976de20938329f31ce3313a6b13b463ec2bc))
* **automation:** add workspace automation schema ([a237f8f](https://github.com/orbit-collective/orbit/commit/a237f8f5d8bbbe65cbfe4e141d7673c325c0429f))
* **automation:** auto-seed default rules on GitHub connect ([add1678](https://github.com/orbit-collective/orbit/commit/add16781437e382512b6fe69d7561c59ae8e9976))
* **automation:** fire issue status changed trigger ([c0e441c](https://github.com/orbit-collective/orbit/commit/c0e441cd5610587dececd79f77f7bc2d9f6e06cc))
* **automation:** log rule create/update/delete/execution to the activity log ([6735414](https://github.com/orbit-collective/orbit/commit/67354147b9d5726519540df3e3b1cbb30c019c4d))
* **automation:** redesign settings/automation as a connected node flow ([0b02132](https://github.com/orbit-collective/orbit/commit/0b02132c002140a9a7de6db3e6680f9f559ee476))
* **automation:** replace button element with custom Button component ([476bc29](https://github.com/orbit-collective/orbit/commit/476bc2902c75df8de1ac620641a512a97e1e9cc2))
* **automation:** replace input element with custom Input component ([1a1d853](https://github.com/orbit-collective/orbit/commit/1a1d8536d4208c3e7e3fd9847bd0a5f1c1b6b380))
* **github:** add connected repositories settings UI ([5e3ce57](https://github.com/orbit-collective/orbit/commit/5e3ce5723d0eb22e0b09189f0dcf3dc74662d24e))
* **github:** add create branch/pull request UI to the Development panel ([0cabe45](https://github.com/orbit-collective/orbit/commit/0cabe45f0d44341ebf056a96b2ddde267ce13f85))
* **github:** add repository list/add/remove relay client methods ([c55b4fe](https://github.com/orbit-collective/orbit/commit/c55b4fe7b554a92da2d219b24d19da1a457015cf))
* **github:** add repository management endpoints and routes ([221c445](https://github.com/orbit-collective/orbit/commit/221c445679a0df9776a65379c19d75124506bf29))
* **github:** add repository model with backfill migration ([39f87bd](https://github.com/orbit-collective/orbit/commit/39f87bda93e41e8073632f2ee7a1938108d4b5c3))
* **github:** create a branch from an Orbit issue ([dab089e](https://github.com/orbit-collective/orbit/commit/dab089ec5ab4b9f1a913cd327a42f855ca232a7e))
* **github:** create a pull request from an Orbit issue ([3d3385b](https://github.com/orbit-collective/orbit/commit/3d3385b9d0eb9601258a89c3905d66639085fd8f))
* **github:** fetch repositories available to connect ([58d687f](https://github.com/orbit-collective/orbit/commit/58d687f2841bd16c7f894caabdd0cd941b57506b))
* **github:** fill a created pull request's body from its repository template ([078ff1b](https://github.com/orbit-collective/orbit/commit/078ff1badd388c97fd5e7709c8939d73aee52db2))
* **github:** fire automation triggers on lifecycle events ([981f622](https://github.com/orbit-collective/orbit/commit/981f622451712085d65865a627598c6a28ea3a55))
* **github:** show CI check and review status badges ([e1806bd](https://github.com/orbit-collective/orbit/commit/e1806bd582609fdbf8a7f666d365db0e3e254464))
* **github:** sync CI check status and review status from webhooks ([cba51da](https://github.com/orbit-collective/orbit/commit/cba51da8ecb3f4009f863c302136d2feb57ef3fa))
* **github:** sync, add, and remove connected repositories ([14e38ad](https://github.com/orbit-collective/orbit/commit/14e38adec6ae3bb0badddd38a120b000a5025bf7))
* **permissions:** add a dedicated permission for creating GitHub branches/PRs ([5b0ba05](https://github.com/orbit-collective/orbit/commit/5b0ba05817f469ec9cb65039d6c39bda419f4841))


### Bug Fixes

* **automation:** condition field picker and responsive flow layout ([29b06a0](https://github.com/orbit-collective/orbit/commit/29b06a041220a7e29f1a12bc9838ee352254614d))
* **automation:** let the Automation tab fill the full settings panel ([7ff4ba8](https://github.com/orbit-collective/orbit/commit/7ff4ba88c17dd19da2c55d673ab431266b5c1f20))
* **github:** resolve repository per relay event ([b10c3f2](https://github.com/orbit-collective/orbit/commit/b10c3f2cbd4171b3d662f25734a8344c93db44b7))
* **github:** surface orbit-api's specific error message on branch/PR failure ([4dc9cc5](https://github.com/orbit-collective/orbit/commit/4dc9cc5a18071a61bfdb42ba79209034e18165f4))
* **layout:** update image source for mail banner ([52069b3](https://github.com/orbit-collective/orbit/commit/52069b344b705bdaa6614e67b8cecc5f807050b7))
* **notifications:** notify the assignee for automation-triggered issue changes ([c0a916d](https://github.com/orbit-collective/orbit/commit/c0a916de858720793235cee9472b7aeb0fba414d))


### Miscellaneous Chores

* release 0.9.4 ([7ce1db8](https://github.com/orbit-collective/orbit/commit/7ce1db825a1e0d221ef57572906c90105d27573f))

## [0.9.3](https://github.com/orbit-collective/orbit/compare/v0.9.2...v0.9.3) (2026-09-24)


### Features

* **github:** add lifecycle schema ([2a8393c](https://github.com/orbit-collective/orbit/commit/2a8393c127d1462e2ce8fbd36f07bf51c4030ac9))
* **github:** parse lifecycle relay fields ([dff7d74](https://github.com/orbit-collective/orbit/commit/dff7d7480c5ff5270a1997a6e93ba561391962e0))
* **github:** sync pull request state ([e1771e4](https://github.com/orbit-collective/orbit/commit/e1771e4d006a6a1e502f653af977ebbd9f848348))
* **github:** update development status badges ([d7ea468](https://github.com/orbit-collective/orbit/commit/d7ea46825af8860eb1ac4a1f40dbffe9c0751eaa))


### Bug Fixes

* **github:** guard opened-replay metadata and tie-break stale checks ([04d4208](https://github.com/orbit-collective/orbit/commit/04d4208866a2160073523c9f13aa8204a18d7270))
* **github:** let a timestamped event apply without a stored baseline ([1ae62f9](https://github.com/orbit-collective/orbit/commit/1ae62f9fd6902e2d8800ba2b64ba2c93240fb241))
* **github:** preserve newer lifecycle state on replays and stale writes ([d4161e2](https://github.com/orbit-collective/orbit/commit/d4161e20b0027a7bb2c09ec3f839b450803976f3))


### Miscellaneous Chores

* release 0.9.3 ([13dea06](https://github.com/orbit-collective/orbit/commit/13dea06821abeabd4286a19253e0b7a403c7fc8d))

## [0.9.2](https://github.com/orbit-collective/orbit/compare/v0.9.1...v0.9.2) (2026-09-24)


### Features

* **github:** add development panel to the issue page ([a9b7011](https://github.com/orbit-collective/orbit/commit/a9b701171f027f054b46ac357fb6d9983b311e58))
* **github:** add pull request metadata schema ([93d7212](https://github.com/orbit-collective/orbit/commit/93d7212bc1199cea7e7247e73a0f6cad6d279e01))
* **github:** expose development data on the issue page ([f928476](https://github.com/orbit-collective/orbit/commit/f928476678213547751c3dbabcee2cb75b1cb37e))
* **github:** parse richer relay event fields ([58ac51a](https://github.com/orbit-collective/orbit/commit/58ac51afa181eb35b52059f92b58cccccd48de2d))


### Bug Fixes

* **github:** harden pull request key parsing and document trust boundary ([b29c255](https://github.com/orbit-collective/orbit/commit/b29c25532350a5ff96c8306bd751a3a3e15ae9dd))


### Miscellaneous Chores

* release 0.9.2 ([eaf723f](https://github.com/orbit-collective/orbit/commit/eaf723fdbb780bdbb18c7843d1671f5a500ee7f4))

## [0.9.1](https://github.com/orbit-collective/orbit/compare/v0.9.0...v0.9.1) (2026-09-23)


### Features

* **github:** add reliability schema ([9621c93](https://github.com/orbit-collective/orbit/commit/9621c93fc859da079fc9d965a43f2d031bc2e9d5))
* **github:** add retry action ([adf9148](https://github.com/orbit-collective/orbit/commit/adf91483f47093297e3ceae7987eb9c006a0f5d9))
* **github:** add shared synchronizer ([526d4c7](https://github.com/orbit-collective/orbit/commit/526d4c794fb8d593a56664f86a9c3979de51c0e5))
* **github:** classify sync errors ([d9671aa](https://github.com/orbit-collective/orbit/commit/d9671aa166b20d2b2df373ce725f1fb2785c6d82))
* **github:** derive integration health ([a2eda9e](https://github.com/orbit-collective/orbit/commit/a2eda9edf6322cadd5993e527c400cd4c439d0ec))
* **github:** expose health metadata to status ([fedc140](https://github.com/orbit-collective/orbit/commit/fedc140e110161c2cdcc65983a473ff86afbc83c))
* **github:** improve integration status ui ([0d7fb43](https://github.com/orbit-collective/orbit/commit/0d7fb4304bb3429e3cf233f9c7e1cfd8c9d20c2f))
* **github:** reset state on reconnect ([c16dff4](https://github.com/orbit-collective/orbit/commit/c16dff4b5050801c8b4c17ab18b59eba1f5e51c0))


### Bug Fixes

* **github:** harden sync recovery against lock races and masked errors ([ae43a40](https://github.com/orbit-collective/orbit/commit/ae43a40a1e1ea70da9b32499023cdadd54209b6f))
* **github:** never crash on an undecryptable relay token ([d78e7d1](https://github.com/orbit-collective/orbit/commit/d78e7d1f2b2a6665a7bd3593a9876e0fd44dca59))
* **github:** queue manual retry instead of blocking ([c9f0962](https://github.com/orbit-collective/orbit/commit/c9f0962337762e9e628e9e267ab47831b660e609))


### Miscellaneous Chores

* release 0.9.1 ([3dd1c74](https://github.com/orbit-collective/orbit/commit/3dd1c741d7d7de5523d09e4567a5910bde2a4a2d))

## [0.9.0](https://github.com/orbit-collective/orbit/compare/v0.8.3...v0.9.0) (2026-09-20)


### Features

* **env:** add ORBIT_API_URL configuration ([ea284a7](https://github.com/orbit-collective/orbit/commit/ea284a7a8dacf90464c95dd5f48ee54d50a5162c))
* **github:** add connect UI ([7219dd0](https://github.com/orbit-collective/orbit/commit/7219dd04c6a2fc9c1ba57d56635cb4c8cdf7ba69))
* **github:** add connection service ([a59747e](https://github.com/orbit-collective/orbit/commit/a59747ec7cef7912ff974363187f0631839bcfb5))
* **github:** add local connection storage ([53a9569](https://github.com/orbit-collective/orbit/commit/53a95691346337126663ec91a5eecfcd8b61d90a))
* **github:** add relay api client ([0470988](https://github.com/orbit-collective/orbit/commit/0470988471dc6f87c9a2f9d8ca2ebf8dc513cba1))
* **github:** expose connect status to settings ([85b882b](https://github.com/orbit-collective/orbit/commit/85b882b846bcc55b90fc967e606369502b4ed86a))
* **github:** parse issue markers ([f599410](https://github.com/orbit-collective/orbit/commit/f5994106f873240d1d27450a0316baa10821c77d))
* **github:** poll relay events ([368fdd8](https://github.com/orbit-collective/orbit/commit/368fdd8f47e36a71eeb07eb212aad5633bb36c6d))
* **github:** process relay events ([c04af79](https://github.com/orbit-collective/orbit/commit/c04af79e0e0d8d6bd9c808a9d20d0dc217a3d480))
* **github:** resolve linked issues ([7bdf8c9](https://github.com/orbit-collective/orbit/commit/7bdf8c98b33bd02a3c2dd2655f92f26a954fdf43))
* **github:** run the scheduler in its own docker compose service ([fa93f64](https://github.com/orbit-collective/orbit/commit/fa93f64399891f28db2eeca59365a3cd8796f07e))
* **github:** show linked pull requests ([37d85a2](https://github.com/orbit-collective/orbit/commit/37d85a2bb070bb1b8ed68d79101406d774dd3b12))
* **github:** wire connect and disconnect routes ([0aaa8e5](https://github.com/orbit-collective/orbit/commit/0aaa8e5545deabb11bba26ab81638f197b8ec10c))


### Bug Fixes

* **github:** default ORBIT_API_URL in docker-compose when unset ([352b0c5](https://github.com/orbit-collective/orbit/commit/352b0c52a20e7ca4db2e6a9c79d66404d05912af))
* **github:** open install tab synchronously to avoid popup blocking ([63d2561](https://github.com/orbit-collective/orbit/commit/63d2561c77180b0e3b0977938a02f6f0c63557fc))

## [0.8.3](https://github.com/orbit-collective/orbit/compare/v0.8.2...v0.8.3) (2026-09-17)


### Features

* **attachments:** add image upload functionality for projects ([a10ab5e](https://github.com/orbit-collective/orbit/commit/a10ab5ec1087b16c67fdfa2afffa84b2cf0d74f6))
* **comments:** add image upload and rendering in comments ([c432acf](https://github.com/orbit-collective/orbit/commit/c432acfa348295b035cd6613b20beab2bc7de0a2))
* **comments:** add image upload support for issue comments ([eb60b54](https://github.com/orbit-collective/orbit/commit/eb60b5406d71c05c66b191a027594e337e5a26e6))
* **comments:** enable image uploads in editable comments ([3bf43b8](https://github.com/orbit-collective/orbit/commit/3bf43b8913a26f5591f3658b3d14a2eb24825b8f))
* **editable-markdown:** enable image click to open in new tab ([3519318](https://github.com/orbit-collective/orbit/commit/3519318a946fe805c58cae920ac60b4cfb3c2f9a))
* **image-handling:** enable click to open rendered images ([29c8ea6](https://github.com/orbit-collective/orbit/commit/29c8ea633f7aa8f72628e76807b11c75281bf4ba))
* **Show:** conditionally render FilterBar based on selectedLook ([921f305](https://github.com/orbit-collective/orbit/commit/921f3057785629f22f65641435ec754bfaacdf93))


### Bug Fixes

* **attachments:** delete the stored file when its insert fails ([bbfb8b7](https://github.com/orbit-collective/orbit/commit/bbfb8b708021535d1a8718f84dff5dfe176e8b81))
* **attachments:** gate uploads behind a write permission ([ed9adae](https://github.com/orbit-collective/orbit/commit/ed9adae18480e6575ef00287339f35d41426265d))
* **image-handling:** insert a batch of pasted images in order ([73234e7](https://github.com/orbit-collective/orbit/commit/73234e7f40f8fe69856f4c51b150866dd5bcfd0e))
* **image-handling:** sanitize the filename used as image alt text ([1b0df96](https://github.com/orbit-collective/orbit/commit/1b0df9668295ce85d39f5fee0588bd3adfd20f4a))
* **projects:** purge attachment files when a project is deleted ([700d5f7](https://github.com/orbit-collective/orbit/commit/700d5f7a4f9165ba76d3aaac071067e6cd816544))


### Miscellaneous Chores

* release 0.8.3 ([9004946](https://github.com/orbit-collective/orbit/commit/90049469adc30c4b865fc9c2744a937d9acc879b))

## [0.8.2](https://github.com/orbit-collective/orbit/compare/v0.8.1...v0.8.2) (2026-09-14)


### Bug Fixes

* **layout:** update notification settings link to use named route ([2ef2599](https://github.com/orbit-collective/orbit/commit/2ef2599a7737c50d9dc67f7f06128019082915be))

## [0.8.1](https://github.com/orbit-collective/orbit/compare/v0.8.0...v0.8.1) (2026-09-13)


### Features

* **qodana:** add new inspections for PHP code analysis ([4d28eb2](https://github.com/orbit-collective/orbit/commit/4d28eb222d6844be661626d5798eef60a501c779))


### Bug Fixes

* **qodana:** remove duplicate PhpUnhandledExceptionInspection entry ([35a904e](https://github.com/orbit-collective/orbit/commit/35a904ea4bc18da1e0d9400a5b24550d508bd488))


### Miscellaneous Chores

* release 0.8.1 ([66b32a9](https://github.com/orbit-collective/orbit/commit/66b32a9a98738e302ad117565f4ead9fe800b1fa))

## [0.8.0](https://github.com/orbit-collective/orbit/compare/v0.7.6...v0.8.0) (2026-09-13)


### Features

* **activity-log:** render issue types and workflow statuses as badges ([8b28c71](https://github.com/orbit-collective/orbit/commit/8b28c7146025fbd4b5d954f861c83b4e76815e11))
* **integrations:** make the Jira import understand issue types, workflows and labels ([e95ec83](https://github.com/orbit-collective/orbit/commit/e95ec83be1355923f1a5719cdf23505757cd7e3a))
* **issue-types:** add create/edit inline editor with icon and color pickers ([6b487ea](https://github.com/orbit-collective/orbit/commit/6b487eae86e64a3542f323dbb4cadce498d19acd))
* **issue-types:** add frontend types and issue type/workflow badges ([1a97459](https://github.com/orbit-collective/orbit/commit/1a974593bcb11301775f913eb4932a6ce1704097))
* **issue-types:** add hierarchy validation for sub-issues under parent-capable types ([5f274e7](https://github.com/orbit-collective/orbit/commit/5f274e76c4a767717af0a3f37864d6ca68f014d5))
* **issue-types:** add issue type and workflow schema foundation ([e884b3b](https://github.com/orbit-collective/orbit/commit/e884b3b6d9657290ccbdde42da1406e7b9db0db3))
* **issue-types:** add issue type CRUD backend and settings routes ([33da159](https://github.com/orbit-collective/orbit/commit/33da1595b3aad8020864a2670f5ffccc07894b36))
* **issue-types:** add Issue Types settings tab with catalog and delete ([4e32cda](https://github.com/orbit-collective/orbit/commit/4e32cda5a092b1887b41ace877869a35f343cb0f))
* **issue-types:** add per-type custom fields stored on the issue ([5ea54ae](https://github.com/orbit-collective/orbit/commit/5ea54aec7ee96130dc9ed4d914f2160cda25e572))
* **issue-types:** add required fields checklist and templates management ([8e9afea](https://github.com/orbit-collective/orbit/commit/8e9afea14185cd54e07abce05e9c5556eb237020))
* **issue-types:** add restricted role types permission checkboxes ([18f215b](https://github.com/orbit-collective/orbit/commit/18f215b5ad622d0d5732844d3c19881f5550f60a))
* **issue-types:** add type column and refactor column definitions into a registry ([ea92e95](https://github.com/orbit-collective/orbit/commit/ea92e95bd725d2883d8c3d1868e6fcc367ef20b4))
* **issue-types:** add workflow status and transition CRUD backend ([9814bf8](https://github.com/orbit-collective/orbit/commit/9814bf8e48ee61a7f84006b70e51f0458b19108d))
* **issue-types:** add workflow tab with status list and transition matrix ([f95fe79](https://github.com/orbit-collective/orbit/commit/f95fe79bf7f4ba224f70d9e3eb312ff8dcc191f6))
* **issue-types:** enforce required fields and add issue templates ([8794da1](https://github.com/orbit-collective/orbit/commit/8794da15e2ed3e63a063bdd51ba99c4b7112b5cb))
* **issue-types:** give each system type its own workflow, hierarchy, template and fields ([7f7317f](https://github.com/orbit-collective/orbit/commit/7f7317f98108c20a4775e7a3c1d4b7e24816a944))
* **issue-types:** let a type be restricted to sub-issue use only ([108826d](https://github.com/orbit-collective/orbit/commit/108826d8da8aa63f50573274662751fb69cd28ab))
* **issue-types:** let each type configure which specific types can be its sub-issues ([6703333](https://github.com/orbit-collective/orbit/commit/6703333d967bcd8a931ac9f8705376f130205554))
* **issue-types:** manage custom fields in settings and fill them on an issue ([d0f99a1](https://github.com/orbit-collective/orbit/commit/d0f99a17c18bd15a321b0ab20fbcd734e302e57e))
* **issue-types:** rebuild the fields modal with editing and a hint input ([334e937](https://github.com/orbit-collective/orbit/commit/334e93727092a8a2f900533660cfc4d028059e29))
* **issue-types:** rebuild the templates modal with editing, drop the dead settings tabs ([00e6679](https://github.com/orbit-collective/orbit/commit/00e6679d2c4bf99e0b8a7e05c24e5bb81f91f6ce))
* **issue-types:** render sub-issue hierarchy as a collapsible tree in the list ([d0d57dc](https://github.com/orbit-collective/orbit/commit/d0d57dcfe83bd2fd8eacaadf28b9d53820473568))
* **issue-types:** replace the new-issue modal with an inline quick-add row ([2a12082](https://github.com/orbit-collective/orbit/commit/2a12082a9db2ddb774302dfba582034eff43164a))
* **issue-types:** seed system issue types with default workflow and backfill existing issues ([a6b24ce](https://github.com/orbit-collective/orbit/commit/a6b24ceb8f712b1856844cec8ddadb537d855aef))
* **issue-types:** show and create sub-issues from the issue detail view ([2f51c69](https://github.com/orbit-collective/orbit/commit/2f51c699640c9ac6b4e776725c4bc0349e648bd9))
* **issue-types:** wire issue create/update to the issue type and workflow model ([da7ca42](https://github.com/orbit-collective/orbit/commit/da7ca427ef4cb8abcc1bc4ec91516dc8319e87d1))
* **issues:** show the parent chain in the issue breadcrumb ([007574d](https://github.com/orbit-collective/orbit/commit/007574da76d3f35f53174e2d553746d720e3eb0c))
* **workflow:** draw the workflow as a draggable flow and flag dead-end statuses ([26369f5](https://github.com/orbit-collective/orbit/commit/26369f5cc02a0aed20b967a1eecbb2ffe3561bc8))
* **workflow:** let the starting status be chosen, and document the new type settings ([c1bc5f9](https://github.com/orbit-collective/orbit/commit/c1bc5f94a645f0d9535c5dc01a36bc2b10fdef5a))


### Bug Fixes

* **activity-log:** resolve issue type badges on the dashboard feed too ([4fc8fb3](https://github.com/orbit-collective/orbit/commit/4fc8fb34a3175c6a65843a8ffbb6afe2be7eecd5))
* **issue-types:** add proper labels for issue type permissions in Roles & Permissions ([8511067](https://github.com/orbit-collective/orbit/commit/851106712be432ab3bccbde916d496c314cf1e0b))
* **issue-types:** apply type templates on create and clear leftover stock statuses ([c19dec2](https://github.com/orbit-collective/orbit/commit/c19dec2b2449ba4fbf985a2b62a6ef4184a51d25))
* **issue-types:** clear stale required flags and stamp top-level defaults on old projects ([3bd4c23](https://github.com/orbit-collective/orbit/commit/3bd4c23af2d8830c254f5730fd62ba9821013671))
* **issue-types:** correct string interpolation in validation messages ([58ca54a](https://github.com/orbit-collective/orbit/commit/58ca54a10783bf46c2fe74cfe1494f049f0c509d))
* **issue-types:** keep the issue date-order triggers when adding the type foreign keys ([2f64e6a](https://github.com/orbit-collective/orbit/commit/2f64e6a59a6f609ed28da4c553ea2ca75722b013))
* **issue-types:** make custom workflow statuses selectable on an issue ([c7b666b](https://github.com/orbit-collective/orbit/commit/c7b666bcc5284a12473b5c546a0743fc009067df))
* **issue-types:** make quick-add render as a real row with editable type ([77c8fd2](https://github.com/orbit-collective/orbit/commit/77c8fd28e9cb400fb74ef3c0aea50d5147c22d39))
* **issue-types:** preview id and defaults in quick-add, show type icons, keep type selectable ([c758ee7](https://github.com/orbit-collective/orbit/commit/c758ee745db933bc0c0a6cdba580d71f20aa4f10))
* **issue-types:** redesign workflow modal and replace native selects with app dropdown ([7279e07](https://github.com/orbit-collective/orbit/commit/7279e07305afe30dd24a4a8710a217799f456c20))
* **issue-types:** serialize issue type and workflow status as camelCase for the UI ([92ed24b](https://github.com/orbit-collective/orbit/commit/92ed24b2c601703fcd8f79e287ac87d20e58030a))
* **issue-types:** stop the defaults upgrade colliding on reused status names ([3eddc19](https://github.com/orbit-collective/orbit/commit/3eddc19b27c9be0d25c14a8fe74bab1196830b5a))
* **issue-types:** turn the issue type create/edit editor into a proper modal ([b1d03c1](https://github.com/orbit-collective/orbit/commit/b1d03c119e1f6eaaca99f33e613e8db02e3239de))
* **issues:** let the type and status badges own their hover highlight ([1708d16](https://github.com/orbit-collective/orbit/commit/1708d1624b4245d3c4ba6f9eb4119e1099739d19))
* **issues:** tone down the sub-issue add row styling ([5fb6a89](https://github.com/orbit-collective/orbit/commit/5fb6a890f41d7d8151e4a8069e056eb7d25cffe2))

## [0.7.6](https://github.com/orbit-collective/orbit/compare/v0.7.5...v0.7.6) (2026-09-12)


### Features

* **activity log:** add role management messages and rendering ([2ecb86d](https://github.com/orbit-collective/orbit/commit/2ecb86d4daff99afc48235ec28d7501aacd2de25))
* **labels:** add per-project label model and taxonomy service ([4236832](https://github.com/orbit-collective/orbit/commit/4236832d5a3d5198b6de4b73c9bf9d0c46dfc2b2))
* **labels:** expose label CRUD routes and settings props ([6405a11](https://github.com/orbit-collective/orbit/commit/6405a119174a6c05d50d2ae388fe6b969228e810))
* **labels:** wire real per-project labels through issues and settings ([2f0ddea](https://github.com/orbit-collective/orbit/commit/2f0ddead978cdbe236b47ce36ac224494d10bf7c))
* **settings:** rebuild labels tab UI with inline editor ([88566b1](https://github.com/orbit-collective/orbit/commit/88566b121e7fb172a63d0325d92df082891c2abd))


### Bug Fixes

* **labels:** decouple label mutation flags from labels.view access ([57e7da1](https://github.com/orbit-collective/orbit/commit/57e7da1c3ca0cb16dc43bac2e94236cfb0363377))
* **labels:** enforce per-action authorization and close import/seed gaps ([a7771fe](https://github.com/orbit-collective/orbit/commit/a7771fe836187e0e445ae94bad888c4de54c5ff9))
* **labels:** split label UI capabilities and fix hardcoded hover color ([5611f54](https://github.com/orbit-collective/orbit/commit/5611f5416a314752b5d35343874022dce75e06dd))


### Miscellaneous Chores

* release 0.7.6 ([101bad2](https://github.com/orbit-collective/orbit/commit/101bad2baf3ac7c3c7c9610463acba05c9f30d5f))

## [0.7.5](https://github.com/orbit-collective/orbit/compare/v0.7.4...v0.7.5) (2026-09-08)


### Bug Fixes

* **tests:** point jest-dom type augmentation at the vitest entry point ([159bb5c](https://github.com/orbit-collective/orbit/commit/159bb5ca54e3ee3d6b3546b9f7b8cecb0e3a67f1))

## [0.7.4](https://github.com/orbit-collective/orbit/compare/v0.7.3...v0.7.4) (2026-09-08)


### Bug Fixes

* **icons:** rename remaining Trash2 to Trash in NotificationItem ([712416a](https://github.com/orbit-collective/orbit/commit/712416a4206cad7f85be5765c72599078ad8a185))
* **icons:** rename Trash2 to Trash for lucide-react 1.41.0 compatibility ([6869006](https://github.com/orbit-collective/orbit/commit/68690067e74e60995f66d8952255d712d926b1c8))

## [0.7.3](https://github.com/orbit-collective/orbit/compare/v0.7.2...v0.7.3) (2026-09-08)


### Features

* **comments:** add support for mentioning users in comments ([20531b3](https://github.com/orbit-collective/orbit/commit/20531b38c71a6e7f5eb3a53260992de44144acf4))
* **comments:** enhance mention functionality to support user IDs ([f6c9a64](https://github.com/orbit-collective/orbit/commit/f6c9a64819ae807223b897da9e8d0bf522f08d27))
* **comments:** implement user mention functionality in comments ([f33d0f0](https://github.com/orbit-collective/orbit/commit/f33d0f02e32eb61c3a7719d087ff3c3c0249d89c))
* **notifications:** add remove functionality for notifications ([9a1fef5](https://github.com/orbit-collective/orbit/commit/9a1fef5e112b7e5b45f3f4b22aac967019e3a9d0))
* **notifications:** log notification deletion in activity log ([4836704](https://github.com/orbit-collective/orbit/commit/48367045fa05493d0a507869244c5dc8a3322960))


### Bug Fixes

* **activity-log:** stop badging numbers found inside quoted text ([e9c4ce4](https://github.com/orbit-collective/orbit/commit/e9c4ce422397d8a0922944398ca711d792b68fa2))
* **comments:** drop tracked mentions on edits that bypass keydown/paste/cut ([6dbf383](https://github.com/orbit-collective/orbit/commit/6dbf383758450d1e19394b47f069e9b038f340d9))
* **comments:** require a mention id to appear as a token in the body ([661135d](https://github.com/orbit-collective/orbit/commit/661135df1575abae5b86ab0601876edd046defd6))
* **comments:** stop re-notifying already-mentioned members on every edit ([d760331](https://github.com/orbit-collective/orbit/commit/d7603316de49c5fbce273e653fd2c3b423b5ab10))
* **comments:** track mention edits by exact range instead of diffing text ([76f23e3](https://github.com/orbit-collective/orbit/commit/76f23e3fdc0f135ac618f50ac5d50859a4fbf3ca))


### Miscellaneous Chores

* release 0.7.3 ([bab74b0](https://github.com/orbit-collective/orbit/commit/bab74b0ff915092b7c6022c92b16d95f9b2e0e61))

## [0.7.2](https://github.com/orbit-collective/orbit/compare/v0.7.1...v0.7.2) (2026-09-03)


### Features

* **alert:** add updateAlert method for modifying alerts ([bdb81e3](https://github.com/orbit-collective/orbit/commit/bdb81e37c99996ab1d1eef7ac2670c7bdab88998))
* **data transfer objects:** add ExternalIssueDTO and ImportResultDTO ([f30c94f](https://github.com/orbit-collective/orbit/commit/f30c94f36158f4d7bbcf649a0d9eb956acdfe40c))
* **external links:** add external issue links functionality ([f842ab7](https://github.com/orbit-collective/orbit/commit/f842ab76f292b6676d78c95ceb2ee7b07e84c5be))
* **import:** implement bulk issue import functionality ([61f2130](https://github.com/orbit-collective/orbit/commit/61f2130d0769713f215bb685fb33d9c19d28303f))
* **integration:** add credentials field to project integrations ([62b1bdf](https://github.com/orbit-collective/orbit/commit/62b1bdf6bf55c81bcb9277f607230fe30aa7025a))
* **integration:** add field mappings for project integrations ([edc91f0](https://github.com/orbit-collective/orbit/commit/edc91f016970cbf8702a68b7d59cbe3deddd442c))
* **integration:** add import progress reporting to settings UI ([0b1f3f2](https://github.com/orbit-collective/orbit/commit/0b1f3f286bd2ed978ac1288dda7d8513d5f25224))
* **integration:** add import settings and mapping functionality ([039687f](https://github.com/orbit-collective/orbit/commit/039687f0e9ba10476db3d1be1020315804746a9e))
* **integration:** add ImportJiraIssuesJob for Jira issue import ([f9a9224](https://github.com/orbit-collective/orbit/commit/f9a9224e84f54e65e1d061b73a79cc9ce7782625))
* **integration:** add IssuesImported event and notification handling ([d535ede](https://github.com/orbit-collective/orbit/commit/d535edef314a5056f2c8d55703b82d18e641e5d0))
* **integration:** add Jira integration controller and service ([3438211](https://github.com/orbit-collective/orbit/commit/343821149f2c9439c95ac707ebd006600a2a7a00))
* **integration:** add JiraApiClient for Jira API interactions ([b9b6fcf](https://github.com/orbit-collective/orbit/commit/b9b6fcfed198776b5ed5f32bb8488f91b674cc18))
* **integration:** add live import progress tracking for Jira ([939e773](https://github.com/orbit-collective/orbit/commit/939e77357bc5b9ca612172730bbbd8d843392df3))
* **integration:** add live import progress tracking for Jira ([c1ddf82](https://github.com/orbit-collective/orbit/commit/c1ddf8219b9391f72cf2f847a133068a1736b387))
* **integration:** add progress reporting for issue import ([f9b4897](https://github.com/orbit-collective/orbit/commit/f9b489733a51af4609945298373df2d27a64e803))
* **integration:** add syncExisting option for issue import ([72a8127](https://github.com/orbit-collective/orbit/commit/72a8127fdb92aec29b073ffbdf2e9565a2763d4b))
* **integration:** Dropdown display & API changes ([b472c6c](https://github.com/orbit-collective/orbit/commit/b472c6c4e6a2e125659570da778df4969df943f2))
* **integration:** enhance import integration settings and mapping ([c86de95](https://github.com/orbit-collective/orbit/commit/c86de95cfb3d7b0c126530f90307781fe63c6e35))
* **integration:** implement IntegrationImporter and registry ([4cc1ff4](https://github.com/orbit-collective/orbit/commit/4cc1ff4ecc1f5713cb27eb65bfbb4a1f10722bed))
* **integration:** implement JiraIntegrationImporter for Jira issue handling ([6f0518c](https://github.com/orbit-collective/orbit/commit/6f0518c1a52819a6441f0b0348c51bd71acc8e28))
* **integration:** update documentation for import integrations ([2a4dcc1](https://github.com/orbit-collective/orbit/commit/2a4dcc1f5e5e7790089f884ceccbf6eb55f39b0c))
* **integration:** update Jira API search method for cursor pagination ([9fbe796](https://github.com/orbit-collective/orbit/commit/9fbe79631d4a4743701004a30ff67abefba7c596))
* **issue:** add parent-child relationship to issues ([df49c22](https://github.com/orbit-collective/orbit/commit/df49c2257b94d2c5009ba858b82e6a5869dfc177))


### Bug Fixes

* **integration:** address CI gaps and Greptile review findings ([f43bfea](https://github.com/orbit-collective/orbit/commit/f43bfea4e6f730d7a67260cf01dc4e090553617e))
* **integration:** remove redundant success flash message on import ([17317ff](https://github.com/orbit-collective/orbit/commit/17317ff3593df71d2326f4f74fd7ca1b46863a5c))


### Miscellaneous Chores

* release 0.7.2 ([6e6b3e3](https://github.com/orbit-collective/orbit/commit/6e6b3e31a2ce227fdd99361d6455ceac430e40d9))

## [0.7.1](https://github.com/orbit-collective/orbit/compare/v0.7.0...v0.7.1) (2026-09-01)


### Features

* **activity log:** enhance author name handling in logs ([aafd377](https://github.com/orbit-collective/orbit/commit/aafd377d04174e7ad761f3b1c6507975ac0ecdee))
* **nsfw:** implement NSFW detection service and tests ([3d78339](https://github.com/orbit-collective/orbit/commit/3d783394ec5d7141f1e7707f7cfc7135fc47518b))
* **qodana:** add additional inspections for PHP quality checks ([daae53a](https://github.com/orbit-collective/orbit/commit/daae53a175806eed269ed35566106341bd458e30))
* **repository:** add search and filter support to getForProject ([00182cf](https://github.com/orbit-collective/orbit/commit/00182cf3fc8bf9cbaa8d65562746683f347d0a51))
* **ui:** add issue preview card on hover in Calendar view ([1e89bb0](https://github.com/orbit-collective/orbit/commit/1e89bb0ce3377330ca7717357eab72c7db2928d2))
* **ui:** add unpaginated issue retrieval for calendar view ([701c1e0](https://github.com/orbit-collective/orbit/commit/701c1e038633b39c5c2ad6f8a44e2ae5cb440d9f))
* **ui:** add Upcoming Deadlines panel to Calendar view ([1aa0c45](https://github.com/orbit-collective/orbit/commit/1aa0c452d10364742a05c0d20425d0c40233caf3))
* **ui:** add user avatars for assignee changes in activity log ([54d86ae](https://github.com/orbit-collective/orbit/commit/54d86ae6293752c653da7dfb594c2705868310ec))
* **ui:** add userId and userAvatar to activity logs ([f50e156](https://github.com/orbit-collective/orbit/commit/f50e156d41483e81668249a5d747afa12ac8a07e))
* **ui:** enhance activity log structure with user details ([8d4d69a](https://github.com/orbit-collective/orbit/commit/8d4d69a1e89c08b89dc1a43a08d7da8b1e20923c))
* **ui:** enhance CalendarView with multi-day issue rendering and priority chips ([067440e](https://github.com/orbit-collective/orbit/commit/067440ecea6b780975813aa27544e5882b5ed011))
* **ui:** implement rich text rendering for activity log changes ([8432d27](https://github.com/orbit-collective/orbit/commit/8432d27a5bc01064d4d1cd94eb78f7797e251d28))
* **ui:** implement week view navigation and issue filtering ([83b2fb1](https://github.com/orbit-collective/orbit/commit/83b2fb17fa3e65639fad101c56a184703a35cb5c))
* **ui:** refactor ActivityLogItem to support grouped entries ([22b3061](https://github.com/orbit-collective/orbit/commit/22b30613b1af0b7e48184b5f564464e47572ef1a))


### Bug Fixes

* **activity log:** escape quotes in assignee names ([aa8f3ce](https://github.com/orbit-collective/orbit/commit/aa8f3ce4202a818d792aab3f56e2749abd5d8aec))
* **activity log:** quote assignee names in logs for clarity ([4449c2e](https://github.com/orbit-collective/orbit/commit/4449c2e4cfa46ef492a17bc8a9eaf84b32ce14d3))


### Miscellaneous Chores

* release 0.7.1 ([020e33b](https://github.com/orbit-collective/orbit/commit/020e33bba3442148beb01193ddfed87c607ee754))

## [0.7.0](https://github.com/orbit-collective/orbit/compare/v0.6.0...v0.7.0) (2026-08-31)


### Features

* **activity-log:** add ActivityLog components and service ([1a22e26](https://github.com/orbit-collective/orbit/commit/1a22e26e2dd25814d6dba4d67026180745d5fa44))
* **ui:** add 'bare' prop to IssueTable for card chrome control ([2632fa2](https://github.com/orbit-collective/orbit/commit/2632fa2578f54b6d2876a218b2726409b988825e))
* **ui:** add Activity view and corresponding tests ([c9b5d09](https://github.com/orbit-collective/orbit/commit/c9b5d09b5619aabded61e0fa7424ccf38ecaf4e4))
* **ui:** add Activity view and integrate activity logs ([abd3aa0](https://github.com/orbit-collective/orbit/commit/abd3aa017623d15155873e2b785e1d2fce9d0785))
* **ui:** add Activity view and update documentation ([afb355b](https://github.com/orbit-collective/orbit/commit/afb355bbdf38cf588f1b7cf6d2d5757947d8a33b))
* **ui:** add Activity view option to MainLayout ([a06a593](https://github.com/orbit-collective/orbit/commit/a06a593c250bed62f0c6d1f4cbd4bf06c631309f))
* **ui:** add category filtering and search functionality to ShortcutHelpModal ([a13a064](https://github.com/orbit-collective/orbit/commit/a13a064019ff8a75df02d892501e15685f618fbf))
* **ui:** add disabled state to NavItem and Sidebar ([cba2407](https://github.com/orbit-collective/orbit/commit/cba240772c4204e8e89eb8da3310478a6ce2182f))
* **ui:** add help links to sidebar menu ([c5dba67](https://github.com/orbit-collective/orbit/commit/c5dba677ebbc2bc6cdb51e033c8225bd5e99f4c3))
* **ui:** add icon support to PageHeader component ([4a8e26a](https://github.com/orbit-collective/orbit/commit/4a8e26a120200fef5b1ad8fd163d5ef451225e8f))
* **ui:** add icon text and ring color support to colors ([375dd55](https://github.com/orbit-collective/orbit/commit/375dd55c3ea081d33ca252788cac4a25c3a421af))
* **ui:** add mobile sidebar toggle space and title truncation in PageHeader ([8a7f4aa](https://github.com/orbit-collective/orbit/commit/8a7f4aa6f74663c7fcfa5d3e763125541fe4c1a9))
* **ui:** add navigation tabs and shortcuts to PageHeader ([90f9ba7](https://github.com/orbit-collective/orbit/commit/90f9ba7977185a0d25d98f46b524b905de940b0f))
* **ui:** add notification filter tabs and improve UI elements ([fe5dbe9](https://github.com/orbit-collective/orbit/commit/fe5dbe90c93d9b17b64faec6009529325e21d5c1))
* **ui:** add search functionality and select all option in EditableSelect and FilterDropdown ([330d0c3](https://github.com/orbit-collective/orbit/commit/330d0c34bb214597dbb0971006cc5da880879001))
* **ui:** add sidebar collapse functionality and update NavItem ([4a704ae](https://github.com/orbit-collective/orbit/commit/4a704ae83f5c0093f7960c6d144c80a37588561e))
* **ui:** implement notifications popup with close functionality ([c0b0cf9](https://github.com/orbit-collective/orbit/commit/c0b0cf912f51bddea03e6f125174073416c2fb10))
* **ui:** update layout components and add help link ([356c6c5](https://github.com/orbit-collective/orbit/commit/356c6c59c59b33dc198e28736e51e73862232c34))

## [0.6.0](https://github.com/orbit-collective/orbit/compare/v0.5.0...v0.6.0) (2026-08-29)


### Features

* **emails:** refactor notification and invitation emails ([08366b0](https://github.com/orbit-collective/orbit/commit/08366b00909cc8b469dc152a862a1e6af816ee73))
* **events:** add event classes for comment and issue management ([dde540d](https://github.com/orbit-collective/orbit/commit/dde540da71128bbc449aa50125ba9dcd455548f6))
* **integrations:** add encrypted webhook URL and per-integration options ([0478e0a](https://github.com/orbit-collective/orbit/commit/0478e0add49cca31e34551e64cad5b22fc487ca5))
* **integrations:** add IssueCreated event and wire it to Discord ([5902aec](https://github.com/orbit-collective/orbit/commit/5902aec30a6d5b59d11c83caf54f84756debcb07))
* **integrations:** add policy and service layer for project integrations ([f9718f5](https://github.com/orbit-collective/orbit/commit/f9718f5b49bf258932b2773082570487dde27ea4))
* **integrations:** add project_integrations table and permissions ([602c66d](https://github.com/orbit-collective/orbit/commit/602c66de9a7156f35d8f6f638c8cb1f9e09cc52c))
* **integrations:** add the controller and route for toggling integrations ([0ba923f](https://github.com/orbit-collective/orbit/commit/0ba923f125695b5631f85ff6fa44508f17f03bc0))
* **integrations:** add the settings endpoint and expose it via Settings/Index ([9d6ab8d](https://github.com/orbit-collective/orbit/commit/9d6ab8de48e04d9a439e667ecdb03450312a8a89))
* **integrations:** expose integration status and permissions from SettingsController ([e91ec32](https://github.com/orbit-collective/orbit/commit/e91ec3224eadfb0683d923da77421a08ee2f127b))
* **integrations:** wire the existing event system to actually notify Discord ([b03da21](https://github.com/orbit-collective/orbit/commit/b03da21874774bc03f99328808c42cf3ee5fcc30))
* **issue:** integrate UserService for assignee management ([9169e81](https://github.com/orbit-collective/orbit/commit/9169e8162e7f1f272a9f5b562f4d4d263792fce7))
* **notifications:** replace notification service with events for issue and comment updates ([73e9a20](https://github.com/orbit-collective/orbit/commit/73e9a2026dcbe9c515bd81c2d7d0cd45fd0dd28c))
* **settings:** add 16 more real brand icons for upcoming integrations ([b8b209d](https://github.com/orbit-collective/orbit/commit/b8b209d680f28d42402781cde877c97a057360a4))
* **settings:** add category filter pills to the integrations tab ([39599e7](https://github.com/orbit-collective/orbit/commit/39599e72ebd0b1f62cd1d028b52ff89792ed6940))
* **settings:** add integration card and detail modal components ([b533335](https://github.com/orbit-collective/orbit/commit/b5333354e7ac1539243a38e6a19d2494e7014525))
* **settings:** editable webhook URL and sub-options in the integration modal ([7295b89](https://github.com/orbit-collective/orbit/commit/7295b8932fa1b6b845a9f9a47d385a0e46ada5f0))
* **settings:** enable integrations tab and add brand icon data ([e130f42](https://github.com/orbit-collective/orbit/commit/e130f42fbe8c6e3383f611ecd449e42bd38b4a1f))
* **settings:** grow the integrations catalog to 21 real tools ([8ce270d](https://github.com/orbit-collective/orbit/commit/8ce270d4d31630b144ab938b55dcc8a6448a1fce))
* **settings:** link to the official integration website from the modal ([1ba7a02](https://github.com/orbit-collective/orbit/commit/1ba7a0278b66b4edf4b2407b66028470d677858b))
* **settings:** move Integrations to Workspace section with real backend ([6dd0def](https://github.com/orbit-collective/orbit/commit/6dd0def2046bc6b9e383c42b53442a7a0161c1af))
* **settings:** rebuild integrations tab as a card grid with detail modal ([cd0920a](https://github.com/orbit-collective/orbit/commit/cd0920a464e56f9fb42fbc8234713fe9775bc9e7))
* **settings:** render the integration overview as markdown ([f6e089a](https://github.com/orbit-collective/orbit/commit/f6e089aebd1339de9f03b8d789e395290b37e66c))
* **settings:** replace gradient placeholders with a real preview component ([9ffae60](https://github.com/orbit-collective/orbit/commit/9ffae604e1add7c36b20d4f135a1a1e66d92bf47))


### Bug Fixes

* **comments:** stop gating the CommentAdded event on assignee logic ([f16f5ec](https://github.com/orbit-collective/orbit/commit/f16f5ec79b3a47d67010c752c7348a3e257bcf58))
* **integrations:** encrypt the queued webhook job payload ([d90a541](https://github.com/orbit-collective/orbit/commit/d90a541c06bf937c9400044d353caf49393c4920))
* **integrations:** stop leaking webhook secrets to logs and retry failed deliveries ([9281862](https://github.com/orbit-collective/orbit/commit/92818623f31fbbebcf8e2b38f308995d0485679b))
* **integrations:** stop transport failures from leaking the webhook url ([01db883](https://github.com/orbit-collective/orbit/commit/01db88366845639331368265c610f331c57d1de4))
* **roles:** add friendly labels for the integrations permissions ([24ded0b](https://github.com/orbit-collective/orbit/commit/24ded0b2ae29026b68bc52f10c48e35aa9bda15e))
* **settings:** use real brand SVGs instead of hand-drawn approximations ([6dba114](https://github.com/orbit-collective/orbit/commit/6dba1147680949029ad74affe8197892373e24f3))

## [0.5.0](https://github.com/orbit-collective/orbit/compare/v0.4.0...v0.5.0) (2026-08-24)


### Features

* **emails:** refactor notification and invitation emails ([81a017e](https://github.com/orbit-collective/orbit/commit/81a017e086c89aa011416cc7334c749a9642540a))
* **events:** add event classes for comment and issue management ([3fbce57](https://github.com/orbit-collective/orbit/commit/3fbce57ddabd0097d919ba7e3832fac2af00abf8))
* **issue:** integrate UserService for assignee management ([e1c671b](https://github.com/orbit-collective/orbit/commit/e1c671b08bb9c5d2c60b43746ca4bc5ea92237fe))
* **notifications:** implement centralized notification listener for events ([0c2ee45](https://github.com/orbit-collective/orbit/commit/0c2ee455f5d052e1a746fcf6c89a90af3657353d))
* **notifications:** replace notification service with events for issue and comment updates ([dd3c074](https://github.com/orbit-collective/orbit/commit/dd3c07431c019b6e721801dc54683f796c268b3c))

## [0.4.0](https://github.com/orbit-collective/orbit/compare/v0.3.0...v0.4.0) (2026-08-22)


### Features

* **alerts:** improve flash alert handling with initial load support ([5ef4564](https://github.com/orbit-collective/orbit/commit/5ef45645113772e43b883300c46296db88b0e5e0))
* **comments:** add edit and delete functionality with permissions ([d8b9096](https://github.com/orbit-collective/orbit/commit/d8b9096d1ffb28f8bf1b2d1e336c08479ac44970))
* **comments:** implement authorization for comment creation and deletion ([9048cd6](https://github.com/orbit-collective/orbit/commit/9048cd60dc47a184af8f1e024c09ad58da9c011d))
* **exceptions:** redirect Inertia requests on access denial with flash error ([690b587](https://github.com/orbit-collective/orbit/commit/690b58726197b80df6c00d13be61cdcc808c3dbc))
* **invitation:** add support for custom roles in project invitations ([c253d40](https://github.com/orbit-collective/orbit/commit/c253d40d88c79bff6bc801c27d114f1eb204576d))
* **members:** implement MemberRoleDropdown for role management ([b07f1f2](https://github.com/orbit-collective/orbit/commit/b07f1f259b47d0b14cb729466724a87fa90081b2))
* **members:** implement PillDropdown for role selection ([5ceb63a](https://github.com/orbit-collective/orbit/commit/5ceb63abf7c4949f6f8c20c9c9f7bae034c9fd4a))
* **members:** refactor member display with new MemberRow component ([d0ef57b](https://github.com/orbit-collective/orbit/commit/d0ef57b8d6d26695d6f8a52039264e633264ed79))
* **ownership:** implement project ownership transfer functionality ([5884849](https://github.com/orbit-collective/orbit/commit/5884849ad956d1012d5315b174243f99a1cd886f))
* **permissions:** add enums for permissions and role types ([9dc99f1](https://github.com/orbit-collective/orbit/commit/9dc99f1507a60473fc9f2ce71d7c8b9c752c2db9))
* **permissions:** create migrations for permissions and roles ([994e85e](https://github.com/orbit-collective/orbit/commit/994e85e0c43f3cec2943482a5caf39a7d1064d08))
* **projects:** add ProjectPickerPanel for project selection ([368c90f](https://github.com/orbit-collective/orbit/commit/368c90fd84f04ec7e6ac9ec93ed5c1e9e0c45772))
* **roles:** add role management components and utilities ([046a17b](https://github.com/orbit-collective/orbit/commit/046a17b510f92d65fd899a9c67d8f784450100f8))
* **roles:** add role permission syncing functionality ([da656af](https://github.com/orbit-collective/orbit/commit/da656afa0dc00b4074a4b6c8ea7001cf08ea223f))
* **roles:** enhance role management UI with new components ([b490f43](https://github.com/orbit-collective/orbit/commit/b490f4343f645a9aa2c2a7deff7b7e6835b56ce0))
* **roles:** implement role assignment and syncing functionality ([0db600c](https://github.com/orbit-collective/orbit/commit/0db600cc2dffaaea6862961aa59d662f50f026a9))
* **roles:** implement role management with permissions ([bfada63](https://github.com/orbit-collective/orbit/commit/bfada63a631c3020bbecb74001d688d788c4b197))
* **roles:** sync system roles for project members ([2aac48c](https://github.com/orbit-collective/orbit/commit/2aac48c07daf60dec3491548d212c7fdf39a2d5e))
* **stat-card:** enhance visual representation with vivid variant ([2176c6e](https://github.com/orbit-collective/orbit/commit/2176c6ee0a068e31920461a67cacf5b3ba1bd278))

## [0.3.0](https://github.com/orbit-collective/orbit/compare/v0.2.0...v0.3.0) (2026-08-19)


### Features

* **projects:** add project-scoped roles, member management, and email invitations ([#133](https://github.com/orbit-collective/orbit/issues/133)) ([01dd84e](https://github.com/orbit-collective/orbit/commit/01dd84e6ce977a8910056d68340436b2509033b0))

## [0.2.0](https://github.com/orbit-collective/orbit/compare/v0.1.0...v0.2.0) (2026-08-16)


### Features

* **account-settings:** add alert handling for notification toggles ([dbe2cf5](https://github.com/orbit-collective/orbit/commit/dbe2cf5c768bf557c6ca264661fcdbdfdc9b6a38))
* **account-settings:** add password change functionality ([31c422c](https://github.com/orbit-collective/orbit/commit/31c422c0349180f39a26926dd43e70dadccae7a1))
* **account-settings:** add password strength meter component ([4973436](https://github.com/orbit-collective/orbit/commit/49734369c8f1d55e2716901a94b0734851bd0add))
* **account-settings:** add per-type notification settings backend ([faa28a2](https://github.com/orbit-collective/orbit/commit/faa28a252bf8539cdc2fe23314219c3141522d60))
* **account-settings:** add session lifetime update feature ([d6881a1](https://github.com/orbit-collective/orbit/commit/d6881a179b347fdfa2a4da6c0f435d589a5e0b5f))
* **account-settings:** add session revocation features ([e146c24](https://github.com/orbit-collective/orbit/commit/e146c24879b1a1ce7501193732620b3e014b6ff3))
* **account-settings:** add user session management features ([038e7ba](https://github.com/orbit-collective/orbit/commit/038e7bab4a8185f6d3001cee535d1926076f938a))
* **account-settings:** enhance security features and add delete account modal ([d4e223b](https://github.com/orbit-collective/orbit/commit/d4e223bb8c2746bcf78677c560a56421fbc04518))
* **account-settings:** implement account deletion feature ([a16f3da](https://github.com/orbit-collective/orbit/commit/a16f3dab284fd86f768c1c6e3c0db7d0c6d5d4f0))
* **account-settings:** implement session lifetime update feature ([4751c2f](https://github.com/orbit-collective/orbit/commit/4751c2f0933090783f75863caefcd409a4401671))
* **account-settings:** integrate notification settings into account settings ([b7f7e28](https://github.com/orbit-collective/orbit/commit/b7f7e28bcdc263250637cc4d71a48b0b09057d16))
* **account-settings:** redesign notifications tab with per-type email toggles ([965c3e4](https://github.com/orbit-collective/orbit/commit/965c3e41e022ff7bcad3768b7380caaf0c9c2552))
* **account-settings:** refactor password form handling and tests ([d4d596b](https://github.com/orbit-collective/orbit/commit/d4d596b411bbf84ccf0e7caaf8cef1b6b188d9f2))
* **account:** add account renaming functionality ([2ce0218](https://github.com/orbit-collective/orbit/commit/2ce0218141dfd40e8d2a4bf919051fff5d2bee5a))
* **account:** add avatar upload and reset functionality ([097ad68](https://github.com/orbit-collective/orbit/commit/097ad6866de5be1b42e134797399b486ca5b5aa1))
* **account:** enforce avatar upload size limit and config ([b8dd19b](https://github.com/orbit-collective/orbit/commit/b8dd19b580efeabfc56c250e7b662ea9d4560924))
* **account:** enhance avatar upload validation and alerts ([68ceb77](https://github.com/orbit-collective/orbit/commit/68ceb77af69244ea86f6ad2c95e4790f69f966d3))
* **account:** improve username update handling and validation ([84b6e79](https://github.com/orbit-collective/orbit/commit/84b6e7923a96fa2488be8222c73a7439de702ce5))
* **activity-log:** add user-level activity log retrieval ([ab7aad6](https://github.com/orbit-collective/orbit/commit/ab7aad604dbe0bf02f9ab75e81215156e88af224))
* **auth:** enforce name length validation for user registration and renaming ([874d8ef](https://github.com/orbit-collective/orbit/commit/874d8efd4cdd409ffe857222779a13626512da47))
* **docker:** enhance environment variable management ([4fd8b96](https://github.com/orbit-collective/orbit/commit/4fd8b96ad9f9079f341c277dfbd2d63933b89045))
* **monitoring:** add uptime-kuma service and commands ([88e3720](https://github.com/orbit-collective/orbit/commit/88e3720beb6e4fd9af401958e7dfe78905ab1f2c))
* **notification-settings:** add method to retrieve all user settings ([2aa91b4](https://github.com/orbit-collective/orbit/commit/2aa91b4b5609e8671ea934855daf8cd480f96423))
* **notification:** add email notification handling ([b88d377](https://github.com/orbit-collective/orbit/commit/b88d3777fdde8a5c2018e13fd5e8821d4a90aca0))
* **notification:** add new notification types for issue updates ([c38235b](https://github.com/orbit-collective/orbit/commit/c38235b1892cdbd9ad5c2f8cc8138ba4748aa4a0))
* **notification:** add notification type handling for comments and issues ([4e79640](https://github.com/orbit-collective/orbit/commit/4e79640c6c687496902718ef6cb22aee4ae0a601))
* **session-management:** implement session lifetime enforcement ([bd65d46](https://github.com/orbit-collective/orbit/commit/bd65d46e2ce9f13aca43aa54484f19857b76e2f5))
* **sessions:** create sessions table migration ([6366cd4](https://github.com/orbit-collective/orbit/commit/6366cd4705c7d65543e07a58ec2f69e66df33056))
* **ui:** add accent color selection to preferences ([09731b1](https://github.com/orbit-collective/orbit/commit/09731b10d8ce2dafbeaf989de632b58863f08f53))
* **ui:** add Breadcrumb component for navigation ([0b6d923](https://github.com/orbit-collective/orbit/commit/0b6d9231781103224c7f91fd6d72cf04f975f0ee))
* **ui:** add theme context and update styles for consistency ([fafe0ab](https://github.com/orbit-collective/orbit/commit/fafe0abc99fd7d626efbcbf07149b93e5aa72e82))
* **ui:** enhance profile settings with avatar upload and preview ([cf98dda](https://github.com/orbit-collective/orbit/commit/cf98ddac6953ca2cbf829020aecd261252590015))
* **ui:** enhance settings tabs with enabled state and "Soon" badge ([cbb1dd2](https://github.com/orbit-collective/orbit/commit/cbb1dd2e415a2c7dc12973cfd00fa766a9c4c3c3))
* **ui:** implement persistent issue view selection ([cf85c66](https://github.com/orbit-collective/orbit/commit/cf85c6620eb091654a4092a8019d8911ac9b2926))
* **ui:** replace SettingsNavigation with SettingsSidebar component ([5e6ae82](https://github.com/orbit-collective/orbit/commit/5e6ae82780b0846a933590de861068d25dc70706))
* **ui:** update account settings to use issue view options ([ddf6062](https://github.com/orbit-collective/orbit/commit/ddf60620dcf5ba03df27528090d1cf96226cc53f))


### Bug Fixes

* **account-settings:** make notification type rows responsive and stop label wrapping ([e69b9b8](https://github.com/orbit-collective/orbit/commit/e69b9b8d41a1727ab8ae7385392a143af6c96f5a))
