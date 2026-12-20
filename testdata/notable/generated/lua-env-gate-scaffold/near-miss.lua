if os.getenv('TEST_CORPUS_EXPECT_IDENTICAL') == '1' then
    if sum.differs > 0 then
        os.exit(1)
    end
end
