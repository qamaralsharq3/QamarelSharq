async def run_test(page, output_dir, page_url):
    try:
        await page.set_viewport_size({'width':1920,'height':1080})
        await page.goto('https://open-link-13--3ery628s.preview.emergentagent.com',wait_until='networkidle')
        await page.wait_for_selector('[data-testid="product-heading"]',timeout=10000)
        root=page.locator('[data-testid="product-heading"]').locator('xpath=ancestor::div[@dir][1]')
        print('PASS: page loaded publicly')
        await page.locator('[data-testid="language-en-btn"]').click(); await page.wait_for_timeout(200)
        assert await root.get_attribute('dir') == 'ltr'
        assert 'Qamar Al Sharq' in await page.locator('[data-testid="product-heading"]').inner_text()
        print('PASS: English text + LTR')
        await page.locator('[data-testid="language-id-btn"]').click(); await page.wait_for_timeout(200)
        assert await root.get_attribute('dir') == 'ltr'
        assert 'Bagikan' in await page.locator('[data-testid="share-link-top-btn"]').inner_text()
        print('PASS: Indonesian text + LTR')
        await page.locator('[data-testid="language-ar-btn"]').click(); await page.wait_for_timeout(200)
        assert await root.get_attribute('dir') == 'rtl'
        assert 'قمر الشرق' in await page.locator('[data-testid="product-heading"]').inner_text()
        print('PASS: Arabic text + RTL')
        await page.locator('[data-testid="view-mode-mobile-btn"]').click(); await page.wait_for_timeout(300)
        mobile_class=await page.locator('[data-testid="email-preview-content"]').locator('xpath=ancestor::div[contains(@class,"max-w-sm")]').count()
        assert mobile_class == 1
        await page.locator('[data-testid="view-mode-desktop-btn"]').click(); await page.wait_for_timeout(300)
        print('PASS: mobile and desktop preview toggles')
        await page.locator('[data-testid="preview-email-modal-btn"]').click()
        await page.wait_for_selector('[role="dialog"]',timeout=3000)
        assert await page.get_by_role('dialog').is_visible()
        print('PASS: modal opens')
        await page.get_by_role('button',name='إغلاق',exact=True).click(); await page.wait_for_timeout(200)
        assert await page.locator('[role="dialog"]').count() == 0
        print('PASS: modal closes')
        await page.set_viewport_size({'width':390,'height':844}); await page.reload(wait_until='networkidle')
        await page.wait_for_selector('[data-testid="product-heading"]',timeout=5000)
        sw=await page.locator('body').evaluate('(e)=>e.scrollWidth'); iw=await page.evaluate('window.innerWidth')
        assert sw <= iw+2,(sw,iw)
        print('PASS: mobile no horizontal overflow')
        print('RESULT: UI flows passed')
    except AssertionError as e: print(f'FINDING: assertion failed: {e}')
    except Exception as e: print(f'FINDING: test execution failed: {e}')
