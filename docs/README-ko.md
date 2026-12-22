# Fusion Manage UX

[English](../.github/README.md) · [日本語](../docs/README-ja.md) · **한국어**

<!-- version -->
**최신 버전: Version 4** (2026-12-22) · [다운로드](https://github.com/yjyoo122/plm-extensions/releases/latest) · [변경 내용](../CHANGELOG.md#한국어)<br>
기반: 원본 2026-12-17 버전, 커밋 [`0287f47`](https://github.com/dickmans/plm-extensions/commit/0287f47)
<!-- /version -->

사용 중인 Autodesk Fusion Manage 테넌트에서 바로 쓸 수 있는 웹 앱 모음입니다. PLM 포털, BOM 편집기, 대시보드, 관리 도구가 들어 있습니다.

이 에디션은 Sven Dickmans의 [plm-extensions](https://github.com/dickmans/plm-extensions)를 기반으로 합니다. 앱 자체는 그대로 두고, 쉽게 시작할 수 있는 Windows 패키지, 설정 마법사, 일본어와 한국어 화면을 추가했습니다.

> 이 소프트웨어는 **Autodesk 공식 제품이 아닙니다**. 있는 그대로 제공되며 보증이나 지원은 없습니다.

## 빠른 시작(Windows)

1. [최신 버전](https://github.com/yjyoo122/plm-extensions/releases/latest) 페이지에서 zip 파일을 내려받습니다.
2. 원하는 폴더에 압축을 풀고 `Start.cmd`를 두 번 클릭합니다.
3. 브라우저에 설정 마법사가 열립니다. 화면 안내에 따라 테넌트를 연결합니다.
4. 마법사가 끝나면 개요 페이지(`http://localhost:8080`)에서 앱을 선택합니다.

PC에 따로 설치되는 것은 없으며 PC 관리자 권한도 필요하지 않습니다. 약 10분이 걸립니다. 각 단계는 [설치 및 사용 안내서](../docs/INSTALL-ko.md)에 자세히 설명되어 있습니다.

테넌트의 일반 설정에서 Client ID를 허용할 권한이 있거나, 대신 설정해 줄 관리자가 있어야 합니다. BOM 관련 앱에는 `Tree Navigator`라는 이름의 BOM 뷰도 필요합니다(안내서 참조).

## 문서

| 문서 | 내용 |
| -- | -- |
| [설치 및 사용 안내서](../docs/INSTALL-ko.md) | 설치 단계, 일상적인 사용법, 문제 해결, 업데이트 방법 |
| [여러 테넌트 사용하기](../docs/TENANTS-ko.md) | 여러 테넌트를 저장하고 전환하는 방법 |
| [브라우저 확장 프로그램](../docs/CHROME-EXTENSION.md#한국어) | Chrome에서 앱을 열고 시작하고 중지하는 방법 |
| [관리 유틸리티](../docs/ADMIN-UTILITIES-ko.md) | 관리 도구 두 개에 필요한 두 번째 APS 응용프로그램 설정 |
| [버전 기록](../CHANGELOG.md#한국어) | 버전별 변경 내용 |

개발자용(영어만 제공): [원본 README](../README.md), [프레임워크 문서](../claude), [번역 구조](../docs/I18N.md), [원본 업데이트 반영](../docs/UPDATING.md)

## 이 에디션에 추가된 기능

- **Windows 패키지**: 압축을 풀고 두 번 클릭하면 됩니다. Node.js도 포함되어 있습니다.
- **설정 마법사**: 테넌트 이름과 Client ID를 입력하면 테넌트의 작업공간을 자동으로 찾습니다. 모든 Fusion Manage 테넌트에서 사용할 수 있습니다.
- **영어, 일본어, 한국어 지원**: 화면 위쪽에서 언제든지 언어를 바꿀 수 있습니다.
- **브라우저 확장 프로그램**: Fusion Manage 메뉴에 항목을 추가하고 시작, 중지 버튼도 제공합니다.
- **편의 버튼**: 홈, 전체 화면, 설정 버튼과 함께, 항목이 필요한 앱에는 항목 선택 화면을 제공합니다.

## 사용 중인 버전 확인 방법

- 앱 개요 페이지 왼쪽 버튼 영역에 **설치된 버전**이 표시됩니다. 설정 마법사 위쪽에도 표시됩니다(Version 4부터).
- 이 페이지 위쪽의 최신 버전과 비교해 보세요. 모든 버전은 [Releases](https://github.com/yjyoo122/plm-extensions/releases)와 [버전 기록](../CHANGELOG.md#한국어)에서 확인할 수 있습니다.
- 각 버전에는 기반이 된 원본의 날짜와 커밋도 적혀 있어, 어떤 코드에서 만들어졌는지 언제든지 추적할 수 있습니다.

## 응용프로그램 목록

| 화면 | 응용프로그램 |
| -- | -- |
| <img src="../public/images/app-portal.jpg" width="420"> | **PLM 포털**<br>PLM을 가끔 사용하는 분도 최신 제품 데이터를 빠르게 확인할 수 있습니다. 태블릿에서도 잘 작동합니다.<br>[▶ 동영상(영어)](https://youtu.be/xSsV0A1iMLs) |
| <img src="../public/images/app-product-catalog.png" width="420"> | **제품 포트폴리오 카탈로그**<br>영업팀이 제품 카테고리와 제품 라인별로 제품을 찾아 기술 사양, 문서, BOM을 확인할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/hroRMjZzueQ) |
| <img src="../public/images/app-workspace-navigator.png" width="420"> | **작업공간 탐색기**<br>작업공간 뷰, 북마크, 최근에 본 레코드를 기준으로 여러 레코드를 한 번에 조회, 비교, 일괄 편집할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/jHBkAuEh32g) |
| <img src="../public/images/app-mobile-client.png" width="420"> | **모바일 클라이언트**<br>휴대폰에서 제품 데이터 확인과 입력, 문서 관리, 워크플로우 동작 수행, 새 프로세스 시작이 가능합니다. |
| <img src="../public/images/app-services-portal.png" width="420"> | **서비스 포털**<br>서비스 팀이 BOM을 탐색하고 문서를 내려받으며 예비 부품 요청과 문제 보고서를 작성할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/VV68HAJaeF4) |
| <img src="../public/images/app-process-dashboard.png" width="420"> | **프로세스 대시보드**<br>문제 보고서 등록처럼 하나의 업무 프로세스에만 집중한 간단한 화면입니다. 제조, 서비스, 공급업체, 고객이 사용할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/VkxJXRQ9Pmg) |
| <img src="../public/images/app-product-data-explorer.png" width="420"> | **제품 데이터 탐색기**<br>KPI, 차트, 3D 강조 표시로 설계를 검토하고 부족한 데이터를 일괄 편집으로 채울 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/hLNB3z_lp2k) |
| <img src="../public/images/app-reports-dashboard.png" width="420"> | **보고서 대시보드**<br>PLM의 여러 차트와 테이블 보고서를 항상 최신 상태로 한 화면에 표시합니다.<br>[▶ 동영상(영어)](https://youtu.be/quNaLQLAT3Q) |
| <img src="../public/images/app-projects-dashboard.png" width="420"> | **프로젝트 대시보드**<br>모든 프로젝트의 진행 상황을 한 화면에서 파악할 수 있습니다. |
| <img src="../public/images/app-compare.png" width="420"> | **BOM 비교**<br>두 BOM을 연동되는 3D 뷰어와 함께 나란히 비교할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/LCwprtYzqqg) |
| <img src="../public/images/app-mbom-editor.png" width="420"> | **제조 BOM 편집기**<br>생산 기술자가 엔지니어링 BOM을 바탕으로 제조 BOM을 작성할 수 있습니다. 사이트별 제조 BOM도 지원합니다.<br>[▶ 동영상(영어)](https://youtu.be/qVhhKlrf1S0) |
| <img src="../public/images/app-sbom-editor.png" width="420"> | **서비스 BOM 편집기**<br>엔지니어링 BOM을 바탕으로 예비 부품, 서비스 키트, 서비스 상품을 정의할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/zVnsrQyO-1o) |
| <img src="../public/images/app-variant-manager.png" width="420"> | **배리언트 관리자**<br>색상, 재질 등의 특성을 기준으로 기존 설계의 BOM 배리언트를 만들 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/v6ZZN3Xo-BM) |
| <img src="../public/images/app-instances.png" width="420"> | **BOM 인스턴스 편집기**<br>BOM에 있는 같은 항목의 각 인스턴스별로 일련번호 등의 특성을 관리할 수 있습니다. |
| <img src="../public/images/app-abom.png" width="420"> | **As-Built BOM 편집기**<br>특정 장비 한 대의 BOM을 만들어 실제 부품을 생산부터 폐기까지 추적할 수 있습니다. |
| <img src="../public/images/app-class-browser.png" width="420"> | **분류 브라우저**<br>분류 데이터로 유사 부품을 찾아 재사용할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/uOyj52kFLlE) |
| <img src="../public/images/app-editor.png" width="420"> | **사양 편집기**<br>구조화된 요구사항을 바탕으로 제품 사양을 작성할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/hW_XPat_Zgw) |
| <img src="../public/images/app-design-review.png" width="420"> | **설계 검토**<br>고객을 설계 검토에 참여시켜 피드백, 파일 공유, 마크업 기반 작업 작성을 할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/AU--qJIMmlE) |
| <img src="../public/images/app-impact-analysis.png" width="420"> | **변경 영향 분석**<br>변경이 BOM, 파일, 관련 항목에 미치는 영향을 승인 전에 확인할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/6A9ZNCxqRKg) |

## 관리 유틸리티 목록

| 화면 | 유틸리티 |
| -- | -- |
| <img src="../public/images/admin-data.png" width="420"> | **데이터 관리자**<br>기존 데이터를 일괄로 정리하고 수정할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/hL4UblHbXw0) |
| <img src="../public/images/admin-insights.png" width="420"> | **테넌트 인사이트**<br>사용자 활동과 데이터 변경을 차트로 확인할 수 있습니다. 시스템 관리자 권한이 필요합니다.<br>[▶ 동영상(영어)](https://youtu.be/WZXGfDKGRHY) |
| <img src="../public/images/admin-comparison.png" width="420"> | **테넌트 비교**<br>두 테넌트 또는 선택한 작업공간의 구성을 비교할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/m6bT6zMB0YY) |
| <img src="../public/images/admin-shortcuts.png" width="420"> | **관리 바로 가기**<br>작업공간, 선택 목록, 스크립트, 역할 설정 화면으로 바로 이동할 수 있습니다.<br>[▶ 동영상(영어)](https://youtu.be/D_qFX90CGAI) |
| <img src="../public/images/admin-outstanding-work.png" width="420"> | **미처리 작업 보고서**<br>모든 사용자의 미처리 작업을 확인할 수 있습니다. 두 번째 APS 응용프로그램이 필요합니다(안내서 참조).<br>[▶ 동영상(영어)](https://youtu.be/zUIfiiAVwVQ) |
| <img src="../public/images/admin-users.png" width="420"> | **사용자 설정 관리자**<br>작업공간 뷰, 대시보드 차트, 테마를 다른 사용자에게 배포할 수 있습니다. 두 번째 APS 응용프로그램이 필요합니다(안내서 참조).<br>[▶ 동영상(영어)](https://youtu.be/hJjxoovwbS8) |
