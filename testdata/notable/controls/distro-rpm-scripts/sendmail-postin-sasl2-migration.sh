/sbin/chkconfig --add sendmail
# Set up the alternatives files for MTAs.
/usr/sbin/alternatives --install /usr/sbin/sendmail mta /usr/sbin/sendmail.sendmail 90 \
	--slave /usr/bin/mailq mta-mailq /usr/bin/mailq.sendmail \
	--slave /usr/bin/newaliases mta-newaliases /usr/bin/newaliases.sendmail \
	--slave /usr/bin/rmail mta-rmail /usr/bin/rmail.sendmail \
	--slave /usr/lib/sendmail mta-sendmail /usr/lib/sendmail.sendmail \
	--slave /etc/pam.d/smtp mta-pam /etc/pam.d/smtp.sendmail \
	--slave /usr/share/man/man8/sendmail.8.gz mta-sendmailman /usr/share/man/man8/sendmail.sendmail.8.gz \
	--slave /usr/share/man/man1/mailq.1.gz mta-mailqman /usr/share/man/man1/mailq.sendmail.1.gz \
	--slave /usr/share/man/man1/newaliases.1.gz mta-newaliasesman /usr/share/man/man1/newaliases.sendmail.1.gz \
	--slave /usr/share/man/man5/aliases.5.gz mta-aliasesman /usr/share/man/man5/aliases.sendmail.5.gz \
	--initscript sendmail

# Rebuild maps
{
	chown root /etc/aliases.db /etc/mail/access.db \
		/etc/mail/mailertable.db /etc/mail/domaintable.db \
		/etc/mail/virtusertable.db
	SM_FORCE_DBREBUILD=1 /etc/mail/make
	SM_FORCE_DBREBUILD=1 /etc/mail/make aliases
} > /dev/null 2>&1

# Move existing SASL2 config to new location.
[ -f /usr/lib/sasl2/Sendmail.conf ] && touch -r /etc/sasl2/Sendmail.conf \
  /usr/lib/sasl2/Sendmail.conf ] && mv -f /usr/lib/sasl2/Sendmail.conf \
  /etc/sasl2 2>/dev/null || :
exit 0
